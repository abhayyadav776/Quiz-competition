import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(username, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen bg-crayon-green flex items-center justify-center p-6 font-crayon">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] max-w-md w-full rotate-[1deg]"
      >
        <h2 className="text-5xl font-black mb-6 text-crayon-purple text-center">Sign Up</h2>
        {error && <p className="text-red-600 font-bold mb-4 bg-red-100 p-2 rounded-xl text-center border-2 border-red-600">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-2xl font-bold mb-1">Username</label>
            <input 
              type="text" 
              className="w-full text-xl p-3 rounded-xl border-4 border-black focus:outline-none focus:ring-4 focus:ring-crayon-orange"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-2xl font-bold mb-1">Email</label>
            <input 
              type="email" 
              className="w-full text-xl p-3 rounded-xl border-4 border-black focus:outline-none focus:ring-4 focus:ring-crayon-orange"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-2xl font-bold mb-1">Password</label>
            <input 
              type="password" 
              className="w-full text-xl p-3 rounded-xl border-4 border-black focus:outline-none focus:ring-4 focus:ring-crayon-orange"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit" 
            className="w-full bg-crayon-orange text-white font-black text-2xl py-3 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] mt-4"
          >
            Join the Fun!
          </motion.button>
        </form>
        <p className="mt-4 text-center text-xl font-bold">
          Already have an account? <Link to="/login" className="text-crayon-blue underline hover:text-blue-800">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
