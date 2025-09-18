import React from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div>
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">
          <Link to="/">HealthCare+</Link>
        </div>
        <ul className="flex gap-6 text-gray-700 font-medium">
          <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
          <li><Link to="/appointments" className="hover:text-blue-500">Show Appointments</Link></li>
          <li><Link to="/admindashboard/allDoctors" className="hover:text-blue-500">Show All Doctors</Link></li>
          <li><Link to="/allPatients" className="hover:text-blue-500">Show All Patients</Link></li>
          <li><Link to="/contact" className="hover:text-blue-500">Contact</Link></li>
        </ul>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </nav>

      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminDashboard;
