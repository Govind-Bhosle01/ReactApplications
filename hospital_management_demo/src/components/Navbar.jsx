import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

const Navbar = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setCurrentUser({ role: storedRole });
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setCurrentUser(null);
    navigate('/login');
  };

  const handleDashboardRedirect = () => {
    const role = currentUser?.role;
    if (role?.includes('ADMIN')) {
      navigate('/admindashboard');
    } else if (role?.includes('DOCTOR')) {
      navigate('/doctordashboard');
    } else if (role?.includes('PATIENT')) {
      navigate('/patientdashboard');
    } else {
      navigate('/dashboard');
    }
  };

  return (
   <nav className="bg-gradient-to-r from-blue-700 to-green-500 text-white px-8 py-4 shadow-lg">
  <div className="max-w-screen-xl mx-auto flex flex-wrap md:flex-nowrap items-center justify-between">
    
    <div className="text-2xl font-extrabold mr-6">
      <Link to="/" className="hover:text-emerald-300 transition duration-300">
        🩺 HealthCare+
      </Link>
    </div>


    <ul className="flex flex-row flex-wrap gap-4 items-center text-sm font-medium mr-auto">
      <li><Link to="/" className="hover:text-yellow-200 transition">Home</Link></li>
      <li><Link to="/services" className="hover:text-yellow-200 transition">Services</Link></li>
      {/* <li><Link to="/reports" className="hover:text-yellow-200 transition">Reports</Link></li>
       */}
       <li><Link to="/showdrs" className="hover:text-yellow-200 transition">Doctors</Link></li>
      <li><Link to="/contact" className="hover:text-yellow-200 transition">Contact</Link></li>
       {currentUser && (
        <li>
          <button
            onClick={handleDashboardRedirect}
            className="bg-white text-blue-700 px-4 py-2 rounded-full font-semibold hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-600 hover:text-white shadow-md transition"
          >
             Go to Dashboard
          </button>
        </li>
      )}
    </ul>

    <div className="flex items-center gap-4 text-sm">
      {currentUser ? (
        <>
          <button
            onClick={handleLogout}
            className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-full font-semibold shadow-md transition"
          >
            Logout
          </button>
          <span className="text-gray-200">
            Role: <strong>{currentUser.role}</strong>
          </span>
        </>
      ) : (
        <Link to="/login">
          <button className="bg-gray-600 hover:bg-emerald-600 text-white px-4 py-2 rounded-full font-semibold shadow-md transition">
            Login
          </button>
        </Link>
      )}
    </div>
  </div>
</nav>

  );
};

export default Navbar;
