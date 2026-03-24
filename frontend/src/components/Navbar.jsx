import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-full flex justify-center z-50">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="w-[98%] max-w-7xl bg-white border-b-8 border-x-4 border-black p-4 md:px-8 mt-2 rounded-[2rem] shadow-[8px_8px_0px_rgba(0,0,0,1)] relative z-50"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <Link to="/" className="flex items-center gap-3 text-4xl font-black tracking-tighter text-crayon-red uppercase transform -rotate-1 hover:rotate-2 hover:scale-105 transition duration-300">
            <span className="text-5xl drop-shadow-md">🧠</span> QuizCrayon
          </Link>
          
          <div className="flex flex-wrap justify-center gap-3 md:gap-5 items-center font-bold text-lg md:text-xl text-black">
            <Link to="/" className="hover:text-crayon-blue transition-colors px-2">Home</Link>
            <Link to="/quizzes" className="hover:text-crayon-purple transition-colors px-2">Quizzes</Link>
            
            {user ? (
              <>
                <Link to="/dashboard">
                  <motion.button 
                    whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 bg-crayon-yellow border-4 border-black rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all"
                  >
                    Dashboard
                  </motion.button>
                </Link>
                <Link to="/create-quiz">
                  <motion.button 
                    whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 bg-crayon-green border-4 border-black rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all"
                  >
                    Create Quiz
                  </motion.button>
                </Link>
                <motion.button 
                  whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}
                  onClick={handleLogout} 
                  className="px-5 py-2 bg-crayon-red text-white border-4 border-black rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all"
                >
                  Logout
                </motion.button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <motion.button 
                    whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-white border-4 border-black rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:bg-gray-100 transition-all font-black"
                  >
                    Login
                  </motion.button>
                </Link>
                <Link to="/signup">
                  <motion.button 
                    whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-crayon-blue text-white border-4 border-black rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all font-black"
                  >
                    Sign Up
                  </motion.button>
                </Link>
              </>
            )}
          </div>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;
