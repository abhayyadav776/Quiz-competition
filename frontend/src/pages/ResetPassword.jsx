import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    try {
      const res = await axios.post(`${API_URL}/auth/reset-password/${token}`, { password });
      setMessage(res.data.message);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing request');
    }
  };

  return (
    <div className="min-h-screen bg-crayon-green flex items-center justify-center p-6 font-crayon">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] max-w-md w-full rotate-[-1deg]"
      >
        <h2 className="text-4xl font-black mb-4 text-crayon-purple text-center">Reset Password</h2>
        <p className="text-lg font-bold text-center mb-6 text-gray-700">Please enter your new password below.</p>
        
        {error && <p className="text-red-600 font-bold mb-4 bg-red-100 p-2 rounded-xl text-center border-2 border-red-600">{error}</p>}
        {message && <p className="text-green-700 font-bold mb-4 bg-green-100 p-2 rounded-xl text-center border-2 border-green-600">{message}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-2xl font-bold mb-1">New Password</label>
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
            className="w-full bg-crayon-yellow text-black font-black text-2xl py-3 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] mt-2"
          >
            Update Password
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
