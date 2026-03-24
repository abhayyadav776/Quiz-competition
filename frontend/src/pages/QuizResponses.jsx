import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaHome, FaArrowLeft, FaMedal } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import { API_URL } from '../config';

export default function QuizResponses() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [results, setResults] = useState([]);
  const [quizName, setQuizName] = useState('Loading Quiz...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResponses = async () => {
      try {
        const [resResults, resQuiz] = await Promise.all([
          axios.get(`${API_URL}/results/quiz/${id}`),
          axios.get(`${API_URL}/quizzes/${id}`)
        ]);
        setResults(resResults.data);
        setQuizName(resQuiz.data.title);
      } catch (err) {
        console.error(err);
        setQuizName('Quiz Not Found');
      } finally {
        setLoading(false);
      }
    };
    fetchResponses();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen bg-crayon-blue flex items-center justify-center font-crayon text-3xl font-black text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-crayon-blue p-8 font-crayon">
      <div className="max-w-4xl mx-auto">
        <div className="flex gap-4 mb-8">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/dashboard')}
            className="bg-white text-black font-black text-xl py-3 px-6 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-2 hover:bg-gray-100"
          >
            <FaArrowLeft /> Dashboard
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="bg-crayon-yellow text-black font-black text-xl py-3 px-6 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-2 hover:bg-yellow-400"
          >
            <FaHome /> Home
          </motion.button>
        </div>

        <div className="bg-white p-8 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] rotate-[-1deg]">
          <h1 className="text-4xl font-black text-crayon-purple mb-2 text-center">Results & Leaderboard</h1>
          <h2 className="text-2xl font-bold text-gray-700 text-center mb-8 border-b-4 border-black pb-4">{quizName}</h2>

          {results.length === 0 ? (
            <div className="text-center p-8 bg-gray-100 rounded-2xl border-4 border-black">
              <p className="text-2xl font-bold text-gray-600">No one has taken this quiz yet!</p>
              <p className="text-xl mt-2">Share the link with your friends to see their scores here.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {results.map((r, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={r._id}
                  className={`flex items-center justify-between p-5 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] ${i === 0 ? 'bg-yellow-200' : i === 1 ? 'bg-gray-200' : i === 2 ? 'bg-orange-200' : 'bg-white'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 flex items-center justify-center rounded-full border-4 border-black font-black text-xl ${i < 3 ? 'bg-white' : 'bg-crayon-blue text-white'}`}>
                      {i < 3 ? <FaMedal className={i === 0 ? 'text-yellow-500' : i === 1 ? 'text-gray-500' : 'text-orange-500'} /> : `#${i + 1}`}
                    </div>
                    <div>
                      <p className="text-2xl font-black">{r.userId ? r.userId.username : r.guestName}</p>
                      <p className="text-sm font-bold text-gray-600">{new Date(r.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div className="text-center bg-white px-6 py-2 rounded-xl border-4 border-black font-black text-2xl">
                    {r.score} <span className="text-xl text-gray-500">/ {r.totalQuestions}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
