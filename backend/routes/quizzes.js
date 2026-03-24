const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Quiz = require('../models/Quiz');

// @route   POST api/quizzes
// @desc    Create a quiz
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, subject, questions } = req.body;
    
    // Validate
    if (!title || !subject || !questions || questions.length === 0) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    const newQuiz = new Quiz({
      title,
      description,
      subject,
      questions,
      creator: req.user.id
    });

    const quiz = await newQuiz.save();
    res.json(quiz);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/quizzes
// @desc    Get all quizzes (public)
router.get('/', async (req, res) => {
  try {
    const quizzes = await Quiz.find().sort({ createdAt: -1 }).populate('creator', 'username');
    // Hide correct answers from public list
    const publicQuizzes = quizzes.map(q => {
      const qObj = q.toObject();
      qObj.questions.forEach(question => {
        delete question.correctAnswerIndex;
      });
      return qObj;
    });
    res.json(publicQuizzes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/quizzes/me
// @desc    Get current user's quizzes
router.get('/me', auth, async (req, res) => {
  try {
    const quizzes = await Quiz.find({ creator: req.user.id }).sort({ createdAt: -1 });
    res.json(quizzes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/quizzes/:id
// @desc    Get a quiz by ID
router.get('/:id', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('creator', 'username');
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    
    const quizObj = quiz.toObject();
    // Do not hide correct answers here, because when answering they submit to '/submit' to get checked
    // Wait, the requirement says "Do NOT show correct answers during the quiz". 
    // If the frontend has the data, someone can inspect network. Better to hide it, and check on backend?
    // Actually, checking on backend is much safer. 
    quizObj.questions.forEach(q => delete q.correctAnswerIndex);
    
    res.json(quizObj);
  } catch (err) {
    if (err.kind === 'ObjectId') return res.status(404).json({ message: 'Quiz not found' });
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/quizzes/:id
// @desc    Delete a quiz
router.delete('/:id', auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    // Check user
    if (quiz.creator.toString() !== req.user.id) {
       return res.status(401).json({ message: 'User not authorized' });
    }

    await quiz.deleteOne();
    res.json({ message: 'Quiz removed' });
  } catch (err) {
    if (err.kind === 'ObjectId') return res.status(404).json({ message: 'Quiz not found' });
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
