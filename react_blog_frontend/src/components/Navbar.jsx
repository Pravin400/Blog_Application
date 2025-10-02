import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLogOut, FiHome, FiLayout, FiPlusCircle } from 'react-icons/fi';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!token) return null;

  const navItems = [
    { path: '/dashboard', icon: <FiLayout size={20} />, label: 'Dashboard' },
    { path: '/create-blog', icon: <FiPlusCircle size={20} />, label: 'Create' },
  ];

  return (
    <motion.nav 
      className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="bg-black/70 backdrop-blur-lg rounded-full p-2 border border-gray-700 shadow-2xl">
        <div className="flex space-x-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`p-3 rounded-full flex items-center justify-center transition-all duration-300 ${
                location.pathname === item.path
                  ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white'
                  : 'bg-gray-800/60 hover:bg-gray-700/80 text-gray-300'
              }`}
            >
              {item.icon}
              <span className="ml-2 hidden md:inline">{item.label}</span>
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="p-3 rounded-full bg-gray-800/60 hover:bg-red-600/90 text-red-400 hover:text-white transition-all duration-300 flex items-center justify-center"
          >
            <FiLogOut size={20} />
            <span className="ml-2 hidden md:inline">Logout</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;