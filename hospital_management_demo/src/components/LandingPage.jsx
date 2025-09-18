  import React, { useEffect, useState } from 'react';
  import { useDispatch, useSelector } from 'react-redux';
  import { fetchdoctors } from '../features/DoctorSlice';
  import DoctorModal from '../components/DoctorModal';
  import '../App.css';
  import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

  const LandingPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { doctors, loading, error } = useSelector((state) => state.doctors);
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    useEffect(() => {
      dispatch(fetchdoctors());
    }, [dispatch]);

    const handleOpenModal = (doctor) => {
      setSelectedDoctor(doctor);
    };

    const handleCloseModal = () => {
      setSelectedDoctor(null);
    };
    
  const handleClick = () => {
    const token = localStorage.getItem("authToken"); 
    const role= localStorage.getItem('userRole')
   if (!token || token.trim() === "") {
  toast.error("Please login first.");
  navigate("/login");
} else {
  if(role.includes('PATIENT')){
  navigate("/bookappintment");
  }
  else{
    toast.error('Only patient can take appointment')
  }

}
  };

    return (
      <>
        <div className="font-sans text-gray-800">

          <section className="bg-blue-600 text-white py-20 px-6 text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome to HealthCare+</h1>
            <p className="text-lg mb-6">
              Compassionate care. Advanced technology. Trusted professionals.
            </p>
        
             <button
  onClick={handleClick}
  className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold transition duration-200 cursor-pointer shadow-sm hover:bg-gray-100 hover:shadow-md"
>
  Book Appointment
</button>

          </section>

          <section className="py-16 px-6 bg-gray-50">
            <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['Emergency Care', 'Cardiology', 'Orthopedics'].map((service, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold mb-2">{service}</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    High-quality care with expert doctors and modern facilities.
                  </p>
                  <button className="text-blue-600 font-medium hover:underline">
                    Learn More
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="py-16 px-6 bg-white">
            <h2 className="text-3xl font-bold text-center mb-10">Meet Our Doctors</h2>
            {loading && <p className="text-center">Loading doctors...</p>}
            {error && <p className="text-center text-red-500">Error: {error}</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col items-center text-center"
                >
                  <img
                    src="https://purepng.com/public/uploads/large/purepng.com-doctordoctorsdoctors-and-nursesclinicianmedical-practitionernotepadfemale-14215268571744ntgi.png"
                    alt={`${doctor.firstName} ${doctor.lastName}`}
                    className="w-24 h-24 rounded-full mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold mb-2">
                    {doctor.firstName} {doctor.lastName}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{doctor.specialty}</p>
                  <p className="text-sm text-gray-500 mb-4">{doctor.experience} years experience</p>
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    onClick={() => handleOpenModal(doctor)}
                  >
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          </section>

          {selectedDoctor && (
            <DoctorModal doctor={selectedDoctor} onClose={handleCloseModal} />
          )}

          <section className="py-16 px-6 bg-white text-center">
            <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
            <p className="mb-6 text-gray-700">
              Call us at +91 98765 43210 or email support@hscaare.com
            </p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">
              Contact Us
            </button>
          </section>

          <footer className="bg-gray-800 text-white py-6 text-center">
            <p>&copy; 2025 Healthcare+ Hospital. All rights reserved.</p>
          </footer>
        </div>
      </>
    );
  };

  export default LandingPage;
