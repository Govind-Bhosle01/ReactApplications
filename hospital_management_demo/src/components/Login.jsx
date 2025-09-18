import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import ErrorModal from './ErrorModal';
import { loginUser } from '../features/authSlice';
import { toast } from 'react-toastify';

function Login() {
  const [loginform, setLoginform] = useState({ email: '', password: '' });
  const [showError, setShowError] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (error) setShowError(true);
  }, [error]);

  const handleCloseModal = () => {
    setShowError(false);
  };

  const handleChange = (e) => {
    setLoginform((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };


const handleSubmit = (e) => {
  e.preventDefault();

  dispatch(loginUser(loginform)).then((result) => {
    const status = result.meta.requestStatus;

    if (status === 'fulfilled') {
      toast.success("Login success.");
      const role = localStorage.getItem('userRole');

      if (role?.includes('ADMIN')) {
        navigate('/admindashboard');
      } else if (role?.includes('DOCTOR')) {
        navigate('/doctordashboard');
      } else if (role?.includes('PATIENT')) {
        navigate('/patientdashboard');
      } else {
        navigate('/dashboard');
      }

    }
    else{
      toast.error('Invalied Username or Password')
      setShowError(false)
      
    }
  });
};


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ErrorModal message={showError ? error : ''} onClose={handleCloseModal} />
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Login Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter email"
              value={loginform.email}
              onChange={handleChange}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="********"
              value={loginform.password}
              onChange={handleChange}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
          >
            {status === 'loading' ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Are you a new user?{' '}
          <Link to="/register" className="text-blue-500 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
