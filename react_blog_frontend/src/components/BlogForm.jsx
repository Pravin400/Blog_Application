import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BlogForm = ({ onSubmit, initialData }) => {
  const [formData, setFormData] = useState(initialData || {
    title: '', content: '', type: '', description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await onSubmit(formData);
    } catch (err) {
      setError('Failed to save blog. Please try again.');
      console.error('Blog save error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800/80 backdrop-blur-lg rounded-3xl p-8 border border-gray-700 shadow-2xl">
      {error && (
        <div className="mb-6 p-4 bg-red-900/50 text-red-300 rounded-xl text-center">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-300 mb-2 text-sm font-medium">Title</label>
          <input 
            name="title"
            placeholder="Enter blog title"
            onChange={handleChange}
            value={formData.title}
            className="w-full p-4 bg-gray-700/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition-all"
            required
          />
        </div>
        
        <div>
          <label className="block text-gray-300 mb-2 text-sm font-medium">Category</label>
          <input 
            name="type"
            placeholder="Blog category"
            onChange={handleChange}
            value={formData.type}
            className="w-full p-4 bg-gray-700/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition-all"
            required
          />
        </div>
        
        <div>
          <label className="block text-gray-300 mb-2 text-sm font-medium">Description</label>
          <textarea 
            name="description"
            placeholder="Short description"
            onChange={handleChange}
            value={formData.description}
            rows="3"
            className="w-full p-4 bg-gray-700/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition-all"
            required
          ></textarea>
        </div>
        
        <div>
          <label className="block text-gray-300 mb-2 text-sm font-medium">Content</label>
          <textarea 
            name="content"
            placeholder="Your blog content"
            onChange={handleChange}
            value={formData.content}
            rows="8"
            className="w-full p-4 bg-gray-700/80 border border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition-all"
            required
          ></textarea>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
            loading 
              ? 'bg-gray-600 cursor-not-allowed' 
              : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700'
          }`}
        >
          {loading ? (
            <div className="flex justify-center items-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Saving...
            </div>
          ) : (
            'Save Blog'
          )}
        </motion.button>
      </form>
    </div>
  );
};

export default BlogForm;