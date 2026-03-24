import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { API_URL } from '../config';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [resetUrl, setResetUrl] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setResetUrl(null);
    try {
      const res = await axios.post(`${API_URL}/auth/forgot-password`, { email });
      setMessage(res.data.message);
      // For development, we are displaying the link directly.
      setResetUrl(res.data.resetUrl);
    } catch (err) {
      setError(err.response?.data?.message || 'Error processing request');
    }
  };

  return (
    <div className="min-h-screen bg-crayon-yellow flex items-center justify-center p-6 font-crayon">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] max-w-md w-full rotate-[1deg]"
      >
        <h2 className="text-4xl font-black mb-4 text-crayon-blue text-center">Forgot Password?</h2>
        <p className="text-lg font-bold text-center mb-6 text-gray-700">Enter your email and we'll help you reset it!</p>
        
        {error && <p className="text-red-600 font-bold mb-4 bg-red-100 p-2 rounded-xl text-center border-2 border-red-600">{error}</p>}
        {message && <p className="text-green-700 font-bold mb-4 bg-green-100 p-2 rounded-xl text-center border-2 border-green-600">{message}</p>}
        {resetUrl && (
          <div className="mb-6 bg-blue-100 p-4 rounded-xl border-4 border-black text-center">
            <p className="font-bold mb-2">Since this is a local project, here is your reset link:</p>
            <a href={resetUrl} target="_blank" rel="noreferrer" className="text-crayon-blue underline break-all font-black">{resetUrl}</a>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit" 
            className="w-full bg-crayon-orange text-white font-black text-2xl py-3 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] mt-2"
          >
            Send Reset Link
          </motion.button>
        </form>
        <p className="mt-4 text-center text-lg font-bold">
          Remembered it? <Link to="/login" className="text-crayon-blue underline hover:text-blue-800">Back to Login</Link>
        </p>
      </motion.div>
    </div>
  );
}
