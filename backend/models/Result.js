const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
  quizId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Can be null if guest
    default: null
  },
  guestName: {
    type: String,
    default: 'Guest'
  },
  score: {
    type: Number,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  answers: [{
    questionIndex: Number,
    selectedOptionIndex: Number,
    isCorrect: Boolean
  }]
}, { timestamps: true });

module.exports = mongoose.model('Result', ResultSchema);
