import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const LoginForm = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setCredentials({ ...credentials, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await axios.post('http://localhost:8080/blog/login/loginuser', credentials);
      // if (res.data === 'Login Successful') {
      //   localStorage.setItem('token', 'authenticated');
      //   navigate('/dashboard');
      // }
//       if (res.data === 'Login Successful') {
//       localStorage.setItem('isLoggedIn', 'true');
//       navigate('/dashboard');
// }/
if (res.data === 'Login Successful') {
  localStorage.setItem('token', 'dummy_token'); // fake token
  navigate('/dashboard');
}

 else {
        setError('Invalid credentials');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="bg-gray-800/80 backdrop-blur-lg rounded-3xl p-8 border border-gray-700 shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2 text-sm font-medium">Email</label>
            <input
              name="email"
              type="email"
              onChange={handleChange}
              className="w-full p-4 bg-gray-700/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition-all"
              placeholder="your@email.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-300 mb-2 text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              className="w-full p-4 bg-gray-700/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          
          {error && (
            <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
              loading 
                ? 'bg-gray-600 cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
            }`}
          >
            {loading ? (
              <div className="flex justify-center items-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing...
              </div>
            ) : (
              'Login to Dashboard'
            )}
          </motion.button>
          
          <div className="text-center pt-4 border-t border-gray-700/50">
            <p className="text-gray-400 text-sm">
              Don't have an account? {' '}
              <a href="/register" className="text-blue-400 hover:text-blue-300 font-medium">
                Register here
              </a>
            </p>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default LoginForm;