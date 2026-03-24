import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const subjectFilter = searchParams.get('subject');

  useEffect(() => {
    fetch('http://localhost:5000/api/quizzes')
      .then(res => res.json())
      .then(data => {
        setQuizzes(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching quizzes:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center mt-20 text-3xl font-black font-crayon text-crayon-blue animate-pulse">Loading Quizzes...</div>;
  }

  const displayedQuizzes = subjectFilter ? quizzes.filter(q => q.subject === subjectFilter) : quizzes;

  return (
    <div className="p-6 font-crayon max-w-6xl mx-auto">
      <h2 className="text-5xl font-black mb-10 text-center text-crayon-purple rotate-[-2deg]">
        Explore {subjectFilter ? `${subjectFilter}` : 'All Quizzes'}
      </h2>
      {subjectFilter && (
        <div className="flex justify-center mb-8">
          <Link to="/quizzes">
            <button className="bg-white text-black border-4 border-black font-bold px-6 py-2 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-gray-100 transition-colors">
              Clear Filter ❌
            </button>
          </Link>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedQuizzes.map((quiz, index) => (
          <motion.div 
            key={quiz._id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white p-6 rounded-3xl border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] transition-all duration-300 flex flex-col"
          >
            <h3 className="text-3xl font-black text-crayon-red mb-3 leading-tight">{quiz.title}</h3>
            <div className="inline-block bg-crayon-yellow px-3 py-1 rounded-full border-2 border-black font-bold text-sm mb-4 self-start">
              {quiz.subject}
            </div>
            <p className="text-slate-700 mb-6 flex-grow font-medium leading-relaxed">{quiz.description}</p>
            <Link to={`/quiz/${quiz._id}`} className="mt-auto">
              <button className="w-full bg-crayon-green text-black font-black text-xl py-3 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-green-400 active:translate-y-[4px] active:shadow-none transition-all">
                Let's Go! 🚀
              </button>
            </Link>
          </motion.div>
        ))}
      </div>
      {displayedQuizzes.length === 0 && (
        <p className="text-center font-bold text-2xl mt-12 text-slate-500">No quizzes available right now. Be the first to create one!</p>
      )}
    </div>
  );
}
