require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Quiz = require('./models/Quiz');
const User = require('./models/User');

const subjects = ['Mathematics', 'Science', 'History', 'Geography', 'General Knowledge'];

const sampleQuestions = {
  'Mathematics': [
    { questionText: "What is 15 + 27?", options: ["42", "32", "52", "40"], correctAnswerIndex: 0 },
    { questionText: "What is the square root of 144?", options: ["10", "12", "14", "16"], correctAnswerIndex: 1 },
    { questionText: "Solve for x: 2x = 10", options: ["2", "4", "5", "8"], correctAnswerIndex: 2 },
    { questionText: "What is 5 cubed?", options: ["25", "75", "100", "125"], correctAnswerIndex: 3 },
    { questionText: "What is 100 / 4?", options: ["20", "25", "30", "50"], correctAnswerIndex: 1 }
  ],
  'Science': [
    { questionText: "What planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], correctAnswerIndex: 1 },
    { questionText: "What is the chemical symbol for water?", options: ["H2O", "O2", "CO2", "NaCl"], correctAnswerIndex: 0 },
    { questionText: "Which gas is most abundant in the Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correctAnswerIndex: 2 },
    { questionText: "What is the center of an atom called?", options: ["Electron", "Proton", "Nucleus", "Neutron"], correctAnswerIndex: 2 },
    { questionText: "Is the sun a star or a planet?", options: ["Star", "Planet", "Asteroid", "Comet"], correctAnswerIndex: 0 }
  ],
  'History': [
    { questionText: "Who was the first President of the United States?", options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], correctAnswerIndex: 1 },
    { questionText: "In which year did World War II end?", options: ["1940", "1942", "1945", "1950"], correctAnswerIndex: 2 },
    { questionText: "Who built the pyramids?", options: ["Romans", "Greeks", "Egyptians", "Mayans"], correctAnswerIndex: 2 },
    { questionText: "What empire was Julius Caesar a part of?", options: ["Roman", "Ottoman", "Mongol", "British"], correctAnswerIndex: 0 },
    { questionText: "Who discovered America in 1492?", options: ["Christopher Columbus", "Leif Erikson", "Ferdinand Magellan", "James Cook"], correctAnswerIndex: 0 }
  ],
  'Geography': [
    { questionText: "What is the capital of France?", options: ["Rome", "Madrid", "Paris", "Berlin"], correctAnswerIndex: 2 },
    { questionText: "Which is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], correctAnswerIndex: 3 },
    { questionText: "How many continents are there?", options: ["5", "6", "7", "8"], correctAnswerIndex: 2 },
    { questionText: "Which country has the largest population?", options: ["India", "USA", "China", "Russia"], correctAnswerIndex: 2 }, 
    { questionText: "What is the longest river in the world?", options: ["Amazon", "Nile", "Mississippi", "Yangtze"], correctAnswerIndex: 1 }
  ],
  'General Knowledge': [
    { questionText: "What is the largest mammal?", options: ["Elephant", "Blue Whale", "Giraffe", "Shark"], correctAnswerIndex: 1 },
    { questionText: "How many days are in a leap year?", options: ["365", "364", "366", "367"], correctAnswerIndex: 2 },
    { questionText: "What color do you get by mixing yellow and blue?", options: ["Red", "Green", "Purple", "Orange"], correctAnswerIndex: 1 },
    { questionText: "Which language is most spoken worldwide?", options: ["Spanish", "English", "Mandarin", "Hindi"], correctAnswerIndex: 1 },
    { questionText: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Quartz"], correctAnswerIndex: 2 }
  ]
};

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/quiz-app', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to DB');

    // Create a dummy user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    let creator = await User.findOne({ email: 'admin@quiz.com' });
    if (!creator) {
      creator = await User.create({
        username: 'AdminCreator',
        email: 'admin@quiz.com',
        password: hashedPassword
      });
      console.log('Created admin user');
    }

    // Clear existing quizzes
    await Quiz.deleteMany({});
    console.log('Cleared existing quizzes');

    const quizzesToInsert = [];

    // Generate 5 quizzes for each subject
    for (let subject of subjects) {
      for (let i = 1; i <= 5; i++) {
        quizzesToInsert.push({
          title: `${subject} Quiz Level ${i}`,
          description: `Test your knowledge in ${subject} with this exciting level ${i} quiz!`,
          subject: subject,
          creator: creator._id,
          questions: sampleQuestions[subject]
        });
      }
    }

    await Quiz.insertMany(quizzesToInsert);
    console.log(`Successfully seeded ${quizzesToInsert.length} quizzes!`);
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDB();
