import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FloatingInput = ({ label, name, type = 'text', value, onChange, required = false }) => (
  <div className="relative">
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder=" "
      required={required}
      className="peer w-full p-4 bg-gray-700/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-0 text-white transition-all
                 placeholder-shown:pt-4 placeholder-shown:pb-4"
    />
    <label
      className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all
                 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                 peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-300"
    >
      {label}
    </label>
    <span className="absolute right-3 top-1/2 -translate-y-1/2 h-0.5 w-0 bg-blue-400 transition-all peer-focus:w-6"></span>
  </div>
);

const RegisterForm = () => {
  const [formData, setFormData] = useState({ firstname: '', lastname: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:8080/blog/login/createuser', formData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 1400);
    } catch (err) {
      setError('Registration failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.97, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="glass p-8">
        {success ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-3">🎉</div>
            <h3 className="text-2xl font-bold text-white">Registration Successful!</h3>
            <p className="text-gray-300 mt-2">Redirecting to login...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <FloatingInput
                label="First Name"
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
                required
              />
              <FloatingInput
                label="Last Name"
                name="lastname"
                value={formData.lastname}
                onChange={handleChange}
                required
              />
            </div>

            <FloatingInput
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <FloatingInput
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />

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
                loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
              }`}
            >
              {loading ? (
                <div className="flex justify-center items-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Creating Account...
                </div>
              ) : (
                'Register Now'
              )}
            </motion.button>

            <div className="text-center pt-4 border-t border-gray-700/50">
              <p className="text-gray-400 text-sm">
                Already have an account? {' '}
                <a href="/login" className="text-blue-400 hover:text-blue-300 font-medium">
                  Login here
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </motion.div>
  );
};

export default RegisterForm;