import { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import BlogCard from '../components/BlogCard';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiFilter } from 'react-icons/fi';

export default function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const navigate = useNavigate();

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8080/blog/blogs');
      setBlogs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Failed to fetch blogs', err);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async id => {
    try {
      await axios.delete(`http://localhost:8080/blog/blogs/${id}`);
      // optimistic refresh
      setBlogs(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error('Delete failed', err);
      // fallback to refetch
      fetchBlogs();
    }
  };

  const handleEdit = blog => {
    navigate('/create-blog', { state: blog });
  };

  // derive categories from blogs
  const categories = useMemo(() => {
    const set = new Set(blogs.map(b => (b.type || 'General')));
    return ['All', ...Array.from(set)];
  }, [blogs]);

  // filtered + searched + sorted list
  const visible = useMemo(() => {
    let out = blogs.slice();
    if (category !== 'All') out = out.filter(b => (b.type || 'General') === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter(b => (b.title || '').toLowerCase().includes(q) || (b.description || '').toLowerCase().includes(q) || (b.content || '').toLowerCase().includes(q));
    }
    out.sort((a, b) => {
      const ta = new Date(a.createdAt || 0).getTime();
      const tb = new Date(b.createdAt || 0).getTime();
      return sort === 'newest' ? tb - ta : ta - tb;
    });
    return out;
  }, [blogs, query, category, sort]);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="glass p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white">All Blogs</h2>
              <p className="text-gray-300 mt-1">Manage, edit and create posts for your readers.</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/create-blog')}
                className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-5 py-2 rounded-lg font-semibold shadow hover:scale-105 transition"
              >
                + Create Blog
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
            <div className="md:col-span-2 flex items-center gap-2 bg-gray-800/60 p-2 rounded-lg border border-gray-700">
              <FiSearch className="text-gray-400 ml-2" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search title, description or content..."
                className="bg-transparent placeholder-gray-400 text-white flex-1 p-2 outline-none"
              />
              <button
                onClick={() => setQuery('')}
                className="text-sm text-gray-300 px-3 py-1 rounded hover:bg-gray-700/40"
              >
                Clear
              </button>
            </div>

            <div className="flex gap-2 justify-end items-center">
              <div className="flex items-center gap-2 bg-gray-800/60 p-2 rounded-lg border border-gray-700">
                <FiFilter className="text-gray-400" />
                <select value={category} onChange={e => setCategory(e.target.value)} className="bg-transparent text-white outline-none p-1">
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="bg-gray-800/60 text-white p-2 rounded-lg border border-gray-700"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-800/60 h-56 rounded-2xl border border-gray-700" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="glass p-10 text-center">
            <h3 className="text-2xl font-semibold text-white">No blogs found</h3>
            <p className="text-gray-300 mt-2">Try creating your first post or adjust filters/search.</p>
            <div className="mt-4">
              <button onClick={() => navigate('/create-blog')} className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-2 rounded-lg">
                Create First Blog
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map(blog => (
              <BlogCard key={blog.id} blog={blog} onDelete={handleDelete} onEdit={handleEdit} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}