import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';
import AuthBackground from '@/assets/AuthBackground.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import useVisibilityToggle from '@/hooks/useVisibilityToggle';
import { useFormValidation } from '@/hooks/useFormValidation';
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { visible: showPassword, toggle: togglePassword } = useVisibilityToggle(false);
  const { errors, validateRequired } = useFormValidation(['email', 'password']);

  async function handleLogin(e) {
    e.preventDefault();
    setIsLoading(true);
    const fields = { email, password };

    if (!validateRequired(fields)) {
      setIsLoading(false);
      return;
    }

    const users = JSON.parse(localStorage.getItem('ticketapp_users') || '[]');
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      toast.failed('Invalid email or password. Please try again.');
      setIsLoading(false);
      return;
    }

    setIsLoading(false);
    localStorage.setItem('ticketapp_session', JSON.stringify(user));
    toast.success(`Welcome back, ${user.name}!`);
    navigate('/dashboard');
  }

  return (
    <div>
      {/* <Navbar /> */}
      <div
        className="bg-cover bg-no-repeat bg-center min-h-screen w-full flex items-center justify-center px-4"
        style={{ backgroundImage: `url(${AuthBackground})` }}
      >
        <div className="backdrop-blur-md bg-white/70 shadow-xl rounded-2xl w-full max-w-md p-8 md:p-10 flex flex-col justify-center">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
            <p className="text-gray-600 text-sm">We're glad to see you again. Log in to your account.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="Email" className="block text-gray-700 font-medium mb-2 text-sm">Email</label>
              <input
                id="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div className="relative">
              <label htmlFor="password" className="block text-gray-700 font-medium mb-2 text-sm">Password</label>
              <input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-[38px] text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-gray-400 text-white font-semibold rounded-xl py-3 hover:bg-gray-600 transition duration-300 shadow-md disabled:opacity-70"
            >
              {!isLoading ? 'Log In' : 'Loading...'}
            </button>

            <p className="text-sm text-gray-700 mt-6 text-center">
              Don’t have an account?{' '}
              <Link to="/signup" className="text-blue-500 font-semibold hover:underline">
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}