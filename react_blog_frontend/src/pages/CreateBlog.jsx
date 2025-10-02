import { useLocation, useNavigate } from 'react-router-dom';
import BlogForm from '../components/BlogForm';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function CreateBlog() {
  const location = useLocation();
  const navigate = useNavigate();
  const blog = location.state;
  const [error, setError] = useState('');

  const handleSubmit = async data => {
    try {
      if (blog) {
        await axios.put('http://localhost:8080/blog/blogs', { ...blog, ...data });
      } else {
        await axios.post('http://localhost:8080/blog/blogs', data);
      }
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to save blog. Please try again.');
      console.error('API Error:', err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-16 px-4 flex flex-col items-center"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-extrabold text-white drop-shadow-lg">
          {blog ? 'Edit Your Blog' : 'Create New Blog'}
        </h2>
        <p className="text-gray-400 mt-3">
          {blog ? 'Refine your masterpiece' : 'Share your ideas with the world'}
        </p>
      </motion.div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {error && (
          <div className="mb-6 p-4 bg-red-900/50 text-red-300 rounded-xl text-center">
            {error}
          </div>
        )}
        <BlogForm onSubmit={handleSubmit} initialData={blog} />
      </motion.div>
    </motion.div>
  );
}