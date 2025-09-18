import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaUserMd, FaBriefcase } from 'react-icons/fa';

const AllDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState('firstName');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get('http://localhost:9090/api/doctors/getall');
        setDoctors(response.data);
        setFilteredDoctors(response.data);
      } catch (error) {
        console.error('Error fetching doctors:', error);
      }
    };

    fetchDoctors();
  }, []);

  useEffect(() => {
    let filtered = doctors.filter((doc) =>
      `${doc.firstName} ${doc.lastName} ${doc.speciality}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );

    if (sortKey === 'firstName') {
      filtered.sort((a, b) => a.firstName.localeCompare(b.firstName));
    } else if (sortKey === 'experience') {
      filtered.sort((a, b) => b.experience - a.experience);
    }

    setFilteredDoctors(filtered);
  }, [searchTerm, sortKey, doctors]);

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6 text-center">👨‍⚕️ Doctors Directory</h2>

      {/* Search and Sort */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <input
          type="text"
          placeholder="🔍 Search by name or specialty..."
          className="w-full md:w-1/2 px-4 py-2 border border-indigo-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="w-full md:w-1/4 px-4 py-2 border border-indigo-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
        >
          <option value="firstName">Sort by Name</option>
          <option value="experience">Sort by Experience</option>
        </select>
      </div>

      {/* Doctor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
          <div
  key={doc.id}
  className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 flex flex-col items-center text-center
             transform transition duration-300 ease-in-out hover:scale-105 hover:shadow-2xl"
>

              {/* Profile Image Placeholder */}
              <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                <FaUserMd className="text-indigo-600 text-3xl" />
              </div>

              <h3 className="text-xl font-semibold text-indigo-800 mb-1">
                {doc.firstName} {doc.lastName}
              </h3>
              <p className="text-sm text-indigo-600 mb-2 font-medium">{doc.speciality}</p>

              <div className="text-sm text-gray-600 space-y-1">
                <p className="flex items-center justify-center gap-2">
                  <FaBriefcase /> Experience: {doc.experience} yrs
                </p>
                <p className="flex items-center justify-center gap-2">
                  <FaEnvelope /> {doc.email}
                </p>
                <p className="flex items-center justify-center gap-2">
                  <FaPhoneAlt /> {doc.contact}
                </p>
                <p className="flex items-center justify-center gap-2">
                  <FaMapMarkerAlt /> {doc.city}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">No doctors found.</p>
        )}
      </div>
    </div>
  );
};

export default AllDoctors;
