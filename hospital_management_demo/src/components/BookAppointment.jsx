import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addAppointment } from '../features/AppointmentSlice';

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    appointmentDate: '',
    reason: '',
    doctorId: '',
    slotId: '',
    time: '',
    location: ''
  });

  const [doctors, setDoctors] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showSlots, setShowSlots] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (showPopup) {
      fetch('http://localhost:9090/api/doctors/getall')
        .then(res => res.json())
        .then(data => setDoctors(data))
        .catch(err => console.error(err));
    }
  }, [showPopup]);
  
const handleChange = (e) => {
  const { name, value } = e.target;
  console.log(`Field changed: ${name} → ${value}`);

  setFormData(prev => ({
    ...prev,
    [name]: value,
  }));
};


  const fetchSlots = async () => {
    if (!formData.doctorId || !formData.date) {
      toast.error('Please select a doctor and date first.');
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:9090/api/slots/available?doctorId=${formData.doctorId}&date=${formData.date}`
      );
      const data = await response.json();
      setAvailableSlots(data);
      console.log(data)
      setShowSlots(true);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch slots.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    //alert("Hello")
    console.log("HEllo",formData.email)
    //alert("Hi")
   dispatch(addAppointment(formData));
  
    toast.success('Appointment scheduled successfully...');
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-indigo-600 mb-6 text-center">Book an Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
             <input
          type="text"
          name="location"
          placeholder="Your location"
          value={formData.location}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />


        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setShowPopup(true)}
            className="flex-1 bg-gradient-to-r from-blue-300 to-green-500 text-gray-800 font-medium py-2 px-4 rounded-md transition-colors"
          >
            Choose Doctor
          </button>

          <button
            type="button"
            onClick={fetchSlots}
            className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-medium py-2 px-4 rounded-md transition-colors"
          >
            Choose Slot
          </button>
        </div>

        <textarea
          name="reason"
          placeholder="Reason for appointment"
          value={formData.reason}
          onChange={handleChange}
          rows="3"
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        ></textarea>

        {formData.doctorId && (
          <p className="text-green-600 text-sm mt-2">Selected Doctor ID: {formData.doctorId}</p>
        )}

        {formData.slotId && (
          <p className="text-blue-600 text-sm mt-2">Selected Slot ID: {formData.slotId}</p>
        )}

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
        >
          Submit
        </button>
      </form>

      {/* Doctor Selection Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-[600px] max-h-[80vh] overflow-y-auto shadow-lg">
            <h3 className="text-lg font-bold mb-4 text-center">Select a Doctor</h3>
            <div className="grid grid-cols-1 gap-4">
              {doctors.map(doctor => (
                <div
                  key={doctor.id}
                  className="border p-4 rounded-md shadow hover:shadow-lg transition duration-200"
                >
                  <h4 className="text-indigo-700 font-semibold text-lg">
                    Dr. {doctor.firstName} {doctor.lastName}
                  </h4>
                  <p className="text-sm text-gray-700">Specialization: {doctor.speciality} </p>
                  <p className="text-sm text-gray-700">Experience: {doctor.experience} years</p>
                  <p className="text-sm text-gray-700">Contact: {doctor.email}</p>
                  <button
                    onClick={() => {
                      setFormData(prev => ({ ...prev, doctorId: doctor.id }));
                      setShowPopup(false);
                    }}
                    className="mt-3 bg-blue-600 hover:bg-indigo-700 text-white py-1 px-3 rounded"
                  >
                    Choose
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-6 block mx-auto bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Slot Selection Display */}
      {showSlots && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-indigo-600 mb-4">Available Slots</h3>
          <div className="grid grid-cols-1 gap-4">
            {availableSlots.length > 0 ? (
              availableSlots.map(slot => (
                <div
                  key={slot.id}
                  className="border p-4 rounded-md shadow hover:shadow-lg transition duration-200"
                >
                  <p><strong>Date:</strong> {slot.date}</p>
                  <p><strong>Time:</strong> {slot.startTime} - {slot.endTime}</p>
                  <button
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        time: slot.startTime,
                        slotId: slot.id,
                      }));
                      toast.success('Slot selected!');
                    }}
                    className="mt-2 bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded"
                  >
                    Select Slot
                  </button>
                </div>
              ))
            ) : (
              <p className="text-red-500">No available slots for this date.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookAppointment;
