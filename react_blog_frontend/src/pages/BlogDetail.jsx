import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiEdit2, FiTrash2, FiClock, FiUser } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBlog = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`http://localhost:8080/blog/blogs/${id}`);
      setBlog(res.data);
    } catch (err) {
      console.error('Failed to fetch blog:', err);
      setError('Failed to load blog. It may not exist.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this blog? This action cannot be undone.')) return;
    try {
      await axios.delete(`http://localhost:8080/blog/blogs/${id}`);
      navigate('/dashboard');
    } catch (err) {
      console.error('Delete failed', err);
      alert('Delete failed, try again.');
    }
  };

  const handleEdit = () => {
    navigate('/create-blog', { state: blog });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass p-8 text-center">
          <h3 className="text-xl font-semibold text-white">Could not load blog</h3>
          <p className="text-gray-300 mt-2">{error || 'Blog not found.'}</p>
          <div className="mt-4">
            <button onClick={() => navigate('/dashboard')} className="px-4 py-2 rounded bg-blue-600 text-white">Back to dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  const {
    title,
    content,
    description,
    type,
    author = 'Unknown',
    createdAt,
    imageUrl,
  } = blog;

  const cover = imageUrl || `https://images.unsplash.com/photo-1506304577923-1a0a8f8f0d9d?q=80&w=2000&auto=format&fit=crop&s=${id || 'cover'}`;
  const displayDate = createdAt ? new Date(createdAt).toLocaleString() : '';

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass overflow-hidden">
          <div className="h-64 bg-cover bg-center" style={{ backgroundImage: `url(${cover})` }} />
          <div className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-indigo-600/20 text-indigo-200 text-xs font-semibold rounded-full">{type || 'General'}</span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-4">{title}</h1>
                <p className="text-gray-400 mt-2 flex items-center gap-4">
                  <span className="flex items-center gap-2"><FiUser /> {author}</span>
                  <span className="flex items-center gap-2"><FiClock /> {displayDate}</span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={handleEdit} className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400 text-gray-900 rounded-lg font-semibold shadow">
                  <FiEdit2 /> Edit
                </button>
                <button onClick={handleDelete} className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold shadow">
                  <FiTrash2 /> Delete
                </button>
              </div>
            </div>

            <p className="text-gray-300 mt-6 leading-relaxed">{description}</p>

            <article className="prose prose-invert max-w-none mt-6 text-gray-200">
              {/* if content contains markdown you could render it; currently rendering raw text */}
              {content}
            </article>
          </div>
        </motion.div>
      </div>
    </div>
  );
}