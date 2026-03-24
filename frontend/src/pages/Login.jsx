import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Login() {
  const [authKey, setAuthKey] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(authKey, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-crayon-blue flex items-center justify-center p-6 font-crayon">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] max-w-md w-full rotate-[-1deg]"
      >
        <h2 className="text-5xl font-black mb-6 text-crayon-red text-center">Login</h2>
        {error && <p className="text-red-600 font-bold mb-4 bg-red-100 p-2 rounded-xl text-center border-2 border-red-600">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-2xl font-bold mb-2">Username or Email</label>
            <input 
              type="text" 
              className="w-full text-xl p-3 rounded-xl border-4 border-black focus:outline-none focus:ring-4 focus:ring-crayon-yellow"
              value={authKey}
              onChange={(e) => setAuthKey(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-2xl font-bold mb-2">Password</label>
            <input 
              type="password" 
              className="w-full text-xl p-3 rounded-xl border-4 border-black focus:outline-none focus:ring-4 focus:ring-crayon-yellow"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit" 
            className="w-full bg-crayon-yellow text-black font-black text-2xl py-3 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] mt-4"
          >
            Let's Go!
          </motion.button>
        </form>
        <p className="mt-6 text-center text-xl font-bold">
          Don't have an account? <Link to="/signup" className="text-crayon-blue underline hover:text-blue-800">Sign Up</Link>
        </p>
        <p className="mt-2 text-center text-lg font-bold">
          Forgot your password? <Link to="/forgot-password" className="text-crayon-red underline hover:text-red-800">Reset It Here</Link>
        </p>
      </motion.div>
    </div>
  );
}
