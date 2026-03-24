import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FaVolumeUp } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../config';

export default function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [quiz, setQuiz] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [guestName, setGuestName] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`${API_URL}/quizzes/${id}`);
        setQuiz(res.data);
        setTimeLeft(res.data.questions.length * 30); // 30 seconds per question
      } catch (err) {
        alert('Quiz not found!');
        navigate('/');
      }
    };
    fetchQuiz();
  }, [id, navigate]);

  useEffect(() => {
    let timer;
    if (hasStarted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (hasStarted && timeLeft === 0) {
      handleSubmit();
    }
    return () => clearInterval(timer);
  }, [hasStarted, timeLeft]);

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 1.2;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-speech not supported in this browser.");
    }
  };

  const handleSelectOption = (index) => {
    const newAnswers = [...answers];
    const existingIdx = newAnswers.findIndex(a => a.questionIndex === currentQIndex);
    if (existingIdx >= 0) {
      newAnswers[existingIdx].selectedOptionIndex = index;
    } else {
      newAnswers.push({ questionIndex: currentQIndex, selectedOptionIndex: index });
    }
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post(`${API_URL}/results/submit/${id}`, {
        guestName: user ? undefined : guestName,
        answers
      });
      navigate(`/results/${quiz._id}`, { state: { resultData: res.data, quizData: quiz } });
    } catch (err) {
      console.error(err);
      alert('Error submitting quiz');
    }
  };

  if (!quiz) return <div className="min-h-screen bg-crayon-yellow flex items-center justify-center text-4xl font-black font-crayon text-black">Loading Quiz...</div>;

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-crayon-yellow flex items-center justify-center p-6 font-crayon">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-10 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] max-w-xl w-full text-center rotate-[-1deg]"
        >
          <span className="bg-crayon-blue text-white px-4 py-1 rounded-full font-bold text-lg border-2 border-black mb-4 inline-block">{quiz.subject}</span>
          <h1 className="text-5xl font-black mb-4 text-crayon-red">{quiz.title}</h1>
          <p className="text-2xl font-bold mb-8 text-gray-700">{quiz.description}</p>
          
          <div className="text-xl font-bold mb-6 bg-gray-100 p-4 rounded-xl border-4 border-black">
            <p>Questions: {quiz.questions.length}</p>
            <p>Time Limit: {Math.floor(timeLeft / 60)}:{('0' + (timeLeft % 60)).slice(-2)}</p>
          </div>

          {!user && (
            <div className="mb-6">
              <input 
                type="text" 
                placeholder="Enter your name to start" 
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full text-xl p-3 border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-crayon-orange"
              />
            </div>
          )}

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (!user && !guestName) return alert('Please enter your name');
              setHasStarted(true);
            }}
            className="w-full bg-crayon-green text-black font-black text-3xl py-4 rounded-2xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:bg-green-400"
          >
            Start Quiz!
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const currentQ = quiz.questions[currentQIndex];
  const currentAnswer = answers.find(a => a.questionIndex === currentQIndex)?.selectedOptionIndex;

  return (
    <div className="min-h-screen bg-crayon-blue flex flex-col p-6 font-crayon relative">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] max-w-4xl mx-auto w-full mb-6">
        <h2 className="text-2xl font-black text-crayon-purple">Question {currentQIndex + 1} of {quiz.questions.length}</h2>
        <div className="text-2xl font-black text-crayon-red flex items-center gap-2">
           ⏱️ {Math.floor(timeLeft / 60)}:{('0' + (timeLeft % 60)).slice(-2)}
        </div>
      </div>

      <div className="max-w-4xl mx-auto w-full flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentQIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-white p-8 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] flex-grow flex flex-col justify-center rotate-[1deg]"
          >
            <div className="flex justify-between items-start mb-8 border-b-4 border-dashed border-gray-300 pb-6">
              <h3 className="text-4xl font-black leading-tight text-gray-800">{currentQ.questionText}</h3>
              <button 
                onClick={() => speakText(currentQ.questionText)}
                className="bg-crayon-yellow p-4 rounded-full border-4 border-black hover:bg-yellow-400 transition ml-4 shrink-0"
              >
                <FaVolumeUp className="text-2xl" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.options.map((opt, i) => (
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  key={i} 
                  onClick={() => handleSelectOption(i)}
                  className={`p-5 rounded-2xl border-4 border-black cursor-pointer shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center justify-between text-2xl font-bold transition-colors ${currentAnswer === i ? 'bg-crayon-green text-black' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                  <span className="flex-grow">{opt}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(opt);
                    }}
                    className="p-2 ml-2 bg-white rounded-full border-2 border-black hover:bg-gray-100"
                  >
                     <FaVolumeUp className="text-sm text-gray-600" />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-8">
          <button 
            disabled={currentQIndex === 0}
            onClick={() => setCurrentQIndex(prev => prev - 1)}
            className="bg-white text-black font-black text-2xl py-3 px-8 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
          >
            Previous
          </button>
          
          {currentQIndex === quiz.questions.length - 1 ? (
             <button 
               onClick={handleSubmit}
               className="bg-crayon-red text-white font-black text-2xl py-3 px-10 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-red-600 animate-pulse"
             >
               Submit Quiz
             </button>
          ) : (
             <button 
               onClick={() => setCurrentQIndex(prev => prev + 1)}
               className="bg-crayon-yellow text-black font-black text-2xl py-3 px-10 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-yellow-400"
             >
               Next
             </button>
          )}
        </div>
      </div>
    </div>
  );
}
