import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaShareAlt, FaChartBar } from 'react-icons/fa';
import { API_URL } from '../config';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyQuizzes();
  }, []);

  const fetchMyQuizzes = async () => {
    try {
      const res = await axios.get(`${API_URL}/quizzes/me`);
      setQuizzes(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const deleteQuiz = async (id) => {
    if (window.confirm('Are you sure you want to delete this quiz?')) {
      try {
        await axios.delete(`${API_URL}/quizzes/${id}`);
        setQuizzes(quizzes.filter(q => q._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const copyShareLink = (id) => {
    const url = `${window.location.origin}/quiz/${id}`;
    navigator.clipboard.writeText(url);
    alert('Share link copied to clipboard!');
  };

  if (loading) return <div className="min-h-screen bg-crayon-blue flex items-center justify-center font-crayon text-3xl font-black">Loading...</div>;

  return (
    <div className="min-h-screen bg-crayon-blue p-8 font-crayon">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-3xl border-8 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] rotate-[-1deg]">
          <h1 className="text-4xl font-black text-crayon-red">Hello, {user?.username}!</h1>
          <Link to="/create-quiz">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-crayon-green text-black font-black text-xl py-3 px-6 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-2"
            >
              <FaPlus /> New Quiz
            </motion.button>
          </Link>
        </div>

        <h2 className="text-3xl font-black text-white mb-6 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">My Quizzes</h2>
        
        {quizzes.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl border-8 border-black text-center shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
            <p className="text-2xl font-bold text-gray-600 mb-4">You haven't created any quizzes yet!</p>
            <p className="text-xl">Click the "New Quiz" button to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz, index) => (
              <motion.div 
                key={quiz._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, rotate: 1 }}
                className="bg-white rounded-3xl border-8 border-black p-5 shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col"
              >
                <div className="mb-4 flex-grow">
                  <span className="bg-crayon-yellow text-black px-3 py-1 rounded-full font-bold text-sm border-2 border-black inline-block mb-3">{quiz.subject}</span>
                  <h3 className="text-2xl font-black mb-2 line-clamp-2 leading-tight">{quiz.title}</h3>
                  <p className="text-gray-700 font-bold line-clamp-2">{quiz.description}</p>
                </div>
                
                <div className="flex justify-between border-t-4 border-black pt-4 mt-auto">
                  <button onClick={() => copyShareLink(quiz._id)} className="text-crayon-blue hover:text-blue-800 flex flex-col items-center">
                    <FaShareAlt className="text-2xl" />
                    <span className="text-sm font-bold mt-1">Share</span>
                  </button>
                  <Link to={`/quiz-responses/${quiz._id}`} className="text-crayon-purple hover:text-purple-800 flex flex-col items-center">
                    <FaChartBar className="text-2xl" />
                    <span className="text-sm font-bold mt-1">Results</span>
                  </Link>
                  <button onClick={() => deleteQuiz(quiz._id)} className="text-crayon-red hover:text-red-800 flex flex-col items-center">
                    <FaTrash className="text-2xl" />
                    <span className="text-sm font-bold mt-1">Delete</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
