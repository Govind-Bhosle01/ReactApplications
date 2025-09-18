import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function DoctorDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); 
    navigate('/login');   
  };

  return (
    <div>
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
    
        <div className="text-2xl font-bold text-blue-600">
          <Link to="/">🏥 HealthCare+</Link>
        </div>

        <ul className="flex gap-6 text-gray-700 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-500 transition duration-200">Home</Link>
          </li>
          <li>
            <Link to="/appointment" className="hover:text-blue-500 transition duration-200">Show Appointments</Link>
          </li>
          <li>
            <Link to="/viewpatient" className="hover:text-blue-500 transition duration-200">View Patients</Link>
          </li>
             <li>
            <Link to="/addslot" className="hover:text-blue-500 transition duration-200">Add Slot</Link>
          </li>
          <li><Link to="/generatebill" className="hover:text-yellow-200 transition">Generate Bill</Link></li>
   
        </ul>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition duration-200"
        >
          Logout
        </button>
      </nav>
    </div>
  );
}

export default DoctorDashboard;
