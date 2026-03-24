import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaCheck } from 'react-icons/fa';
import { API_URL } from '../config';

export default function CreateQuiz() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState('');
  const [questions, setQuestions] = useState([
    { questionText: '', options: ['', '', '', ''], correctAnswerIndex: 0 }
  ]);
  const [createdQuizId, setCreatedQuizId] = useState(null);
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswerIndex: 0 }]);
  };

  const removeQuestion = (index) => {
    const minQs = questions.filter((_, i) => i !== index);
    if(minQs.length === 0) return;
    setQuestions(minQs);
  };

  const handleQuestionChange = (index, field, value) => {
    const newQs = [...questions];
    newQs[index][field] = value;
    setQuestions(newQs);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const newQs = [...questions];
    newQs[qIndex].options[optIndex] = value;
    setQuestions(newQs);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/quizzes`, {
        title, description, subject, questions
      });
      setCreatedQuizId(res.data._id);
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating quiz');
    }
  };

  if (createdQuizId) {
    const shareUrl = `${window.location.origin}/quiz/${createdQuizId}`;
    return (
      <div className="min-h-screen bg-crayon-green flex items-center justify-center p-8 font-crayon">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-10 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] max-w-2xl w-full text-center rotate-[-1deg]"
        >
          <div className="bg-crayon-yellow w-24 h-24 rounded-full border-4 border-black mx-auto flex items-center justify-center mb-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <FaCheck className="text-5xl text-black" />
          </div>
          <h2 className="text-5xl font-black mb-4 text-crayon-purple">Quiz Created!</h2>
          <p className="text-2xl font-bold mb-8 text-gray-700">Awesome job! Your quiz is ready to be shared with friends.</p>
          
          <div className="bg-gray-100 p-6 rounded-2xl border-4 border-black mb-8 relative">
            <p className="text-lg font-bold mb-2 text-left">Share this link:</p>
            <div className="flex items-center gap-2 bg-white border-4 border-black p-3 rounded-xl">
              <input 
                type="text" 
                readOnly 
                value={shareUrl} 
                className="w-full text-xl focus:outline-none bg-transparent"
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  navigator.clipboard.writeText(shareUrl);
                  alert('Link Copied to Clipboard!');
                }}
                className="bg-crayon-blue text-white font-black px-4 py-2 rounded-lg border-2 border-black hover:bg-blue-600"
              >
                Copy
              </motion.button>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/dashboard')}
            className="w-full bg-crayon-orange text-white font-black text-3xl py-4 rounded-2xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:bg-orange-500"
          >
            Go to Dashboard
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-crayon-green p-8 font-crayon">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)]">
          <h1 className="text-4xl font-black text-crayon-purple mb-6 text-center">Create a New Quiz!</h1>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <label className="block text-2xl font-bold mb-2">Quiz Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  required
                  className="w-full text-xl p-3 border-4 border-black rounded-xl focus:ring-4 focus:ring-crayon-orange"
                />
              </div>
              <div className="flex-1">
                <label className="block text-2xl font-bold mb-2">Subject</label>
                <input 
                  type="text" 
                  value={subject} 
                  onChange={(e) => setSubject(e.target.value)} 
                  placeholder="e.g. Math, Science"
                  required
                  className="w-full text-xl p-3 border-4 border-black rounded-xl focus:ring-4 focus:ring-crayon-orange"
                />
              </div>
            </div>

            <div>
              <label className="block text-2xl font-bold mb-2">Description</label>
              <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                required
                className="w-full text-xl p-3 border-4 border-black rounded-xl focus:ring-4 focus:ring-crayon-orange h-24"
              ></textarea>
            </div>

            <div className="mt-8">
              <h2 className="text-3xl font-black text-crayon-blue mb-4">Questions</h2>
              {questions.map((q, qIndex) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={qIndex} 
                  className="bg-gray-100 p-6 mb-6 rounded-2xl border-4 border-black relative shadow-[6px_6px_0_0_rgba(0,0,0,1)]"
                >
                  {questions.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removeQuestion(qIndex)}
                      className="absolute -top-4 -right-4 bg-crayon-red text-white p-3 rounded-full border-4 border-black hover:bg-red-600 transition"
                    >
                      <FaTrash />
                    </button>
                  )}
                  
                  <div className="mb-4">
                    <label className="block text-xl font-bold mb-2">Question {qIndex + 1}</label>
                    <input 
                      type="text" 
                      value={q.questionText} 
                      onChange={(e) => handleQuestionChange(qIndex, 'questionText', e.target.value)} 
                      required
                      className="w-full text-lg p-2 border-4 border-black rounded-lg focus:ring-4 focus:ring-crayon-blue"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {q.options.map((opt, oIndex) => (
                      <div key={oIndex} className="flex items-center gap-2">
                        <input 
                          type="radio" 
                          name={`correct-${qIndex}`} 
                          checked={q.correctAnswerIndex === oIndex}
                          onChange={() => handleQuestionChange(qIndex, 'correctAnswerIndex', oIndex)}
                          className="w-6 h-6 accent-crayon-green cursor-pointer"
                        />
                        <input 
                          type="text" 
                          value={opt} 
                          onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                          placeholder={`Option ${oIndex + 1}`}
                          required
                          className={`w-full p-2 border-4 border-black rounded-lg focus:ring-2 focus:ring-crayon-yellow ${q.correctAnswerIndex === oIndex ? 'bg-green-100' : 'bg-white'}`}
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
              
              <button 
                type="button" 
                onClick={addQuestion}
                className="w-full bg-crayon-blue text-white font-bold text-xl py-3 rounded-xl border-4 border-black flex items-center justify-center gap-2 hover:bg-blue-600 border-dashed"
              >
                <FaPlus /> Add Another Question
              </button>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              className="mt-8 w-full bg-crayon-yellow text-black font-black text-3xl py-4 rounded-2xl border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex items-center justify-center gap-3 hover:bg-yellow-400"
            >
              <FaCheck /> Save Quiz
            </motion.button>
          </form>
        </div>
      </div>
    </div>
  );
}
