import React, { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { addDoctor } from '../features/DoctorSlice';
import { toast } from 'react-toastify';

const AddDoctorForm = () => {
  const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.doctors);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    gender: '',
    speciality: '',
    contact: '',
    age: '',
    experience: '',
    city: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     try {
      dispatch(addDoctor(formData));
      toast.success('doctor added successfully..')
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        gender: '',
        speciality: '',
        contact: '',
        age: '',
        experience: '',
        city: ''
      });
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Add Doctor</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block text-sm font-medium text-gray-700">First Name</label>
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="w-1/2">
            <label className="block text-sm font-medium text-gray-700">Last Name</label>
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
        </div>


        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required />
          </div>
          <div className="w-1/2">
            <label className="block text-sm font-medium text-gray-700">Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required>
              <option value="">Select</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block text-sm font-medium text-gray-700">Speciality</label>
            <input type="text" name="speciality" value={formData.speciality} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="w-1/2">
            <label className="block text-sm font-medium text-gray-700">Contact</label>
            <input type="text" name="contact" value={formData.contact} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-1/3">
            <label className="block text-sm font-medium text-gray-700">Age</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="w-1/3">
            <label className="block text-sm font-medium text-gray-700">Experience (years)</label>
            <input type="number" name="experience" value={formData.experience} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="w-1/3">
            <label className="block text-sm font-medium text-gray-700">City</label>
            <input type="text" name="city" value={formData.city} onChange={handleChange}
              className="mt-1 w-full border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

  
        <button type="submit"
          className="w-full mt-6 bg-blue-600 text-white py-2 px-4 text-sm rounded-md hover:bg-blue-700 transition duration-200">
          Add Doctor
        </button>
      </form>
    </div>
  );
};

export default AddDoctorForm;
