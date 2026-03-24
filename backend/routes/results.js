const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Result = require('../models/Result');
const Quiz = require('../models/Quiz');
const jwt = require('jsonwebtoken');

// Optional auth middle to get user if logged in, but not block if not
const optionalAuth = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) {
    return next();
  }
  try {
    const splitToken = token.split(' ')[1];
    if(splitToken) {
       const decoded = jwt.verify(splitToken, process.env.JWT_SECRET || 'secret_key');
       req.user = decoded.user;
    }
  } catch(err) {
    // Ignore invalid token for optional auth
  }
  next();
};

// @route   POST api/results/submit/:quizId
// @desc    Submit a quiz and get result
router.post('/submit/:quizId', optionalAuth, async (req, res) => {
  const { guestName, answers } = req.body;
  
  try {
    const quiz = await Quiz.findById(req.params.quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    let score = 0;
    const processedAnswers = [];
    
    // Calculate score
    quiz.questions.forEach((q, index) => {
      const submittedAnswer = answers.find(a => a.questionIndex === index);
      const isCorrect = submittedAnswer && submittedAnswer.selectedOptionIndex === q.correctAnswerIndex;
      if (isCorrect) score += 1;
      
      processedAnswers.push({
        questionIndex: index,
        selectedOptionIndex: submittedAnswer ? submittedAnswer.selectedOptionIndex : null,
        isCorrect: !!isCorrect,
        correctOptionIndex: q.correctAnswerIndex // we return the correct answer after submission
      });
    });

    const newResult = new Result({
      quizId: quiz._id,
      userId: req.user ? req.user.id : null,
      guestName: req.user ? undefined : (guestName || 'Guest'),
      score,
      totalQuestions: quiz.questions.length,
      answers: processedAnswers
    });

    const result = await newResult.save();
    
    res.json({
      resultId: result._id,
      score,
      totalQuestions: quiz.questions.length,
      answers: processedAnswers
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/results/quiz/:quizId
// @desc    Get all results for a specific quiz (for admin dashboard/leaderboard)
router.get('/quiz/:quizId', async (req, res) => {
  try {
    const results = await Result.find({ quizId: req.params.quizId })
                                .sort({ score: -1, createdAt: 1 })
                                .populate('userId', 'username');
    res.json(results);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/results/me
// @desc    Get all results for logged in user
router.get('/me', auth, async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user.id })
                                .sort({ createdAt: -1 })
                                .populate('quizId', 'title subject');
    res.json(results);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
