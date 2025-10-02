import { motion } from 'framer-motion';
import RegisterForm from '../components/RegisterForm';

export default function Register() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-10"
      >
        <h2 className="text-4xl font-extrabold text-white drop-shadow-lg">
          Create Your Account
        </h2>
        <p className="text-gray-400 mt-3">
          Join us and start creating amazing blogs
        </p>
      </motion.div>
      <RegisterForm />
    </motion.div>
  );
}