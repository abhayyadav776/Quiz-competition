import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPlay, FaPencilAlt, FaSignInAlt, FaCalculator, FaFlask, FaLandmark, FaGlobeAmericas, FaLightbulb, FaLaptopCode, FaMusic, FaFutbol, FaStar, FaTrophy, FaUserFriends } from 'react-icons/fa';

export default function Home() {
  const [joinLink, setJoinLink] = useState('');
  const navigate = useNavigate();

  const handleJoin = () => {
    if (!joinLink.trim()) return;
    let quizId = joinLink.trim();
    if (quizId.includes('/quiz/')) {
      quizId = quizId.split('/quiz/')[1].split('/')[0];
    }
    navigate(`/quiz/${quizId}`);
  };

  const categories = [
    { name: 'Mathematics', icon: <FaCalculator />, color: 'bg-crayon-red', hover: 'hover:bg-red-500' },
    { name: 'Science', icon: <FaFlask />, color: 'bg-crayon-green', hover: 'hover:bg-green-500' },
    { name: 'History', icon: <FaLandmark />, color: 'bg-crayon-yellow', hover: 'hover:bg-yellow-400' },
    { name: 'Geography', icon: <FaGlobeAmericas />, color: 'bg-crayon-blue', hover: 'hover:bg-blue-500' },
    { name: 'Knowledge', icon: <FaLightbulb />, color: 'bg-crayon-purple', hover: 'hover:bg-purple-500' },
    { name: 'Coding', icon: <FaLaptopCode />, color: 'bg-crayon-orange', hover: 'hover:bg-orange-500' },
    { name: 'Music', icon: <FaMusic />, color: 'bg-pink-500', hover: 'hover:bg-pink-400' },
    { name: 'Sports', icon: <FaFutbol />, color: 'bg-teal-500', hover: 'hover:bg-teal-400' },
  ];

  return (
    <div className="bg-notebook font-crayon overflow-x-hidden relative min-h-screen">
      
      {/* Background Floating Elements */}
      <FaStar className="absolute top-20 left-10 text-yellow-400 text-6xl opacity-50 float-1 hidden lg:block" />
      <FaStar className="absolute top-40 right-20 text-blue-400 text-5xl opacity-50 float-2 hidden lg:block" />
      <FaTrophy className="absolute bottom-96 left-32 text-orange-400 text-7xl opacity-30 float-2 hidden lg:block" />
      <FaLightbulb className="absolute bottom-60 right-10 text-green-400 text-6xl opacity-40 float-1 hidden lg:block" />

      {/* HERO SECTION */}
      <div className="flex flex-col lg:flex-row items-center justify-center px-6 py-12 lg:py-24 gap-12 max-w-[90rem] mx-auto w-full relative z-10">
        
        {/* Left Content */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <div className="bg-white p-8 lg:p-14 rounded-[3rem] border-8 border-black shadow-[16px_16px_0_0_rgba(0,0,0,1)] w-full rotate-[-2deg] lg:rotate-[-1deg]">
            <div className="inline-block bg-crayon-yellow text-black font-black px-4 py-2 border-4 border-black rounded-xl mb-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)] transform rotate-2">
              #1 Quiz Platform 🚀
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black mb-6 text-crayon-red leading-[1.1] tracking-tight">
              Ultimate <br/><span className="text-crayon-blue underline decoration-8 decoration-crayon-yellow underline-offset-8">Quiz</span> Challenge!
            </h1>
            
            <p className="text-2xl md:text-3xl font-bold mb-10 text-gray-800 leading-snug">
              Create, Share, and Play vibrant quizzes with your friends across any device! Unleash your imagination.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 w-full">
              <Link to="/quizzes" className="flex-1">
                <motion.button 
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full flex items-center justify-center gap-3 bg-crayon-green text-black font-black text-2xl md:text-3xl py-5 px-6 rounded-2xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:bg-green-400 transition-colors"
                >
                  <FaPlay /> Play Now
                </motion.button>
              </Link>
              <Link to="/dashboard" className="flex-1">
                <motion.button 
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full flex items-center justify-center gap-3 bg-crayon-purple text-white font-black text-2xl md:text-3xl py-5 px-6 rounded-2xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:bg-purple-500 transition-colors"
                >
                  <FaPencilAlt /> Create Quiz
                </motion.button>
              </Link>
            </div>

            <div className="mt-10 bg-blue-50 p-5 rounded-3xl border-4 border-black shadow-[Inner_4px_4px_0_0_rgba(0,0,0,0.1)] flex flex-col md:flex-row gap-4 items-center">
              <input 
                type="text" 
                placeholder="Got a Quiz Link? Paste it here..." 
                value={joinLink}
                onChange={(e) => setJoinLink(e.target.value)}
                className="flex-grow w-full text-xl md:text-2xl p-4 border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-crayon-blue"
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleJoin}
                className="w-full md:w-auto bg-crayon-blue text-white font-black text-2xl py-4 px-10 rounded-xl border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex items-center justify-center gap-3 whitespace-nowrap hover:bg-blue-600 transition"
              >
                <FaSignInAlt /> Join
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0, rotate: 10 }}
          animate={{ scale: 1, opacity: 1, rotate: 3 }}
          transition={{ duration: 1, type: 'spring', delay: 0.2 }}
          className="flex-1 hidden lg:flex justify-center items-center relative float-1"
        >
          <div className="absolute inset-0 bg-crayon-yellow rounded-full blur-3xl opacity-40 transform scale-150"></div>
          <img 
            src="/hero_quiz.png" 
            alt="Fun Crayon Quiz Characters" 
            className="w-full max-w-2xl object-contain drop-shadow-[25px_25px_0_rgba(0,0,0,0.4)] z-10 rounded-[3rem] border-8 border-white bg-white p-4"
            onError={(e) => e.target.style.display = 'none'}
          />
        </motion.div>
      </div>

      {/* HORIZONTAL INFINITE MARQUEE */}
      <div className="w-full bg-black py-10 overflow-hidden relative border-y-8 border-crayon-orange z-20 shadow-[0_15px_30px_rgba(0,0,0,0.3)] transform -rotate-1 scale-105">
        <h2 className="text-white text-center text-4xl font-black mb-8 tracking-widest uppercase items-center justify-center flex gap-4">
          <FaStar className="text-crayon-yellow" /> Select A Category To Start <FaStar className="text-crayon-yellow" />
        </h2>
        <div className="flex w-full overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap items-center shrink-0">
            {[...categories, ...categories, ...categories].map((cat, index) => (
              <Link to={`/quizzes?subject=${encodeURIComponent(cat.name)}`} key={index} className="mx-4 shrink-0">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: index % 2 === 0 ? -5 : 5, y: -10 }} 
                  className={`${cat.color} ${cat.hover} text-white p-6 rounded-[2.5rem] border-4 border-white shadow-[8px_8px_0_0_rgba(255,255,255,0.4)] flex flex-col items-center justify-center w-56 h-56 cursor-pointer transition-all duration-300`}
                >
                  <div className="text-7xl mb-4 text-black drop-shadow-[3px_3px_0_rgba(255,255,255,1)]">{cat.icon}</div>
                  <span className="font-black text-3xl text-center leading-tight tracking-wide drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{cat.name}</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS SECTION */}
      <div className="w-full max-w-7xl mx-auto py-24 px-6 relative z-10">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-16 text-black drop-shadow-[4px_4px_0_rgba(255,255,255,1)]">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <motion.div whileHover={{ y: -10 }} className="bg-crayon-yellow p-8 rounded-3xl border-8 border-black shadow-[10px_10px_0_0_rgba(0,0,0,1)] text-center transform rotate-1">
            <div className="bg-white w-24 h-24 rounded-full border-4 border-black mx-auto flex items-center justify-center mb-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-5xl">
              📝
            </div>
            <h3 className="text-3xl font-black mb-4">Create</h3>
            <p className="text-xl font-bold">Write your own custom questions and design the perfect quiz for any topic.</p>
          </motion.div>

          <motion.div whileHover={{ y: -10 }} className="bg-crayon-green p-8 rounded-3xl border-8 border-black shadow-[10px_10px_0_0_rgba(0,0,0,1)] text-center transform -rotate-1 mt-0 md:mt-8">
            <div className="bg-white w-24 h-24 rounded-full border-4 border-black mx-auto flex items-center justify-center mb-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-5xl">
              🔗
            </div>
            <h3 className="text-3xl font-black mb-4">Share</h3>
            <p className="text-xl font-bold">Send your unique link to friends. They can join instantly from any device!</p>
          </motion.div>

          <motion.div whileHover={{ y: -10 }} className="bg-crayon-blue p-8 rounded-3xl border-8 border-black shadow-[10px_10px_0_0_rgba(0,0,0,1)] text-center transform rotate-2 text-white">
            <div className="bg-white w-24 h-24 rounded-full border-4 border-black mx-auto flex items-center justify-center mb-6 shadow-[4px_4px_0_0_rgba(0,0,0,1)] text-5xl">
              🏆
            </div>
            <h3 className="text-3xl font-black mb-4">Win</h3>
            <p className="text-xl font-bold text-gray-100">Compete for the highest score and climb the leaderboard to prove you're the best.</p>
          </motion.div>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-full bg-white border-t-8 border-black p-10 relative mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <Link to="/" className="text-4xl font-black tracking-tighter text-crayon-red uppercase">
              🧠 QuizCrayon
            </Link>
            <p className="text-xl font-bold text-gray-600 mt-2">Making learning fun and colorful.</p>
          </div>
          <div className="flex gap-4">
             <div className="w-12 h-12 bg-crayon-blue rounded-full border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)]"></div>
             <div className="w-12 h-12 bg-crayon-red rounded-full border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)]"></div>
             <div className="w-12 h-12 bg-crayon-yellow rounded-full border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)]"></div>
          </div>
        </div>
        <p className="text-center text-lg font-bold mt-10 text-gray-500">© 2026 QuizCrayon. All rights reserved.</p>
      </footer>
    </div>
  );
}
