import React from 'react';

const DoctorModal = ({ doctor, onClose }) => {
  if (!doctor) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-200 via-white to-blue-200 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 max-w-sm text-left relative transition-all duration-300">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold"
        >
          &times;
        </button>

        {/* Doctor Info */}
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://purepng.com/public/uploads/large/purepng.com-doctordoctorsdoctors-and-nursesclinicianmedical-practitionernotepadfemale-14215268571744ntgi.png"
            alt={`${doctor.firstName} ${doctor.lastName}`}
            className="w-28 h-28 rounded-full object-cover shadow-md mb-3"
          />
          <h2 className="text-2xl font-semibold text-gray-800">{doctor.firstName} {doctor.lastName}</h2>
          <p className="text-sm text-blue-600 mt-1 font-medium">{doctor.specialty}</p>
        </div>

        {/* Doctor Details */}
        <ul className="text-sm text-gray-700 space-y-2">
          <li><strong className="text-gray-900">Age:</strong> {doctor.age}</li>
          <li><strong className="text-gray-900">Gender:</strong> {doctor.gender}</li>
          <li><strong className="text-gray-900">Experience:</strong> {doctor.experience} years</li>
          <li><strong className="text-gray-900">City:</strong> {doctor.city}</li>
          <li><strong className="text-gray-900">Contact:</strong> {doctor.contact}</li>
          <li>
            <strong className="text-gray-900">Email:</strong>{' '}
            <a href={`mailto:${doctor.email}`} className="text-blue-500 hover:underline">
              {doctor.email}
            </a>
          </li>
        </ul>

        {/* Footer Action */}
        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorModal;
