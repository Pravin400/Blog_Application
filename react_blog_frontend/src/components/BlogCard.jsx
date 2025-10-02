import React from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiClock, FiUser } from 'react-icons/fi';

const truncate = (str, n = 140) => (str && str.length > n ? str.slice(0, n) + '…' : str);

const BlogCard = ({ blog, onDelete, onEdit }) => {
  const {
    id,
    title,
    description,
    type,
    author = 'Unknown',
    createdAt,
    imageUrl,
  } = blog || {};

  const displayDate = createdAt ? new Date(createdAt).toLocaleDateString() : '—';
  const cover = imageUrl || `https://images.unsplash.com/photo-1506304577923-1a0a8f8f0d9d?q=80&w=1400&auto=format&fit=crop&s=${id || 'placeholder'}`;

  return (
    <motion.article
      layout
      whileHover={{ translateY: -6 }}
      className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-800/70 to-gray-900/60 border border-gray-700"
    >
      <div
        className="h-40 sm:h-44 md:h-48 bg-center bg-cover"
        style={{ backgroundImage: `url(${cover})` }}
        aria-hidden
      />
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-block px-3 py-1 bg-indigo-600/20 text-indigo-200 text-xs font-semibold rounded-full">
              {type || 'General'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-xs">
            <span className="flex items-center gap-1"><FiUser /> <span className="ml-0.5">{author}</span></span>
            <span className="flex items-center gap-1"><FiClock /> <span className="ml-0.5">{displayDate}</span></span>
          </div>
        </div>

        <h3 className="text-lg md:text-xl font-semibold text-white leading-snug">{title}</h3>

        <p className="text-sm text-gray-300 leading-relaxed">{truncate(description || blog.content || '', 160)}</p>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(blog)}
              aria-label="Edit blog"
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-400/90 text-gray-900 rounded-lg text-sm font-medium hover:scale-105 transition"
            >
              <FiEdit2 /> Edit
            </button>

            <button
              onClick={() => {
                if (confirm('Delete this blog? This action cannot be undone.')) onDelete(id);
              }}
              aria-label="Delete blog"
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition"
            >
              <FiTrash2 /> Delete
            </button>
          </div>

          <a
            href={`/blog/${id}`}
            className="text-sm text-blue-300 hover:underline hidden sm:inline"
          >
            Read more →
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;