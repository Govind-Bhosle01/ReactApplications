import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CreateSlot() {
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const storedDoctorId = localStorage.getItem('userid');
    if (storedDoctorId) {
      setDoctorId(storedDoctorId);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('authToken');

    const slotData = {
      doctorId: parseInt(doctorId),
      slots: [
        {
          date,
          startTime,
          endTime
        }
      ]
    };

    try {
      await axios.post('http://localhost:9090/api/doctors/timeslot', slotData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setMessage('Slot added successfully!');
      setDate('');
      setStartTime('');
      setEndTime('');
    } catch (error) {
      setMessage('Failed to add slot. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">Add Slot</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          value={doctorId}
          disabled
          className="w-full px-4 py-2 border rounded bg-gray-100 text-gray-600"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full px-4 py-2 border rounded"
        />
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
          className="w-full px-4 py-2 border rounded"
        />
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          required
          className="w-full px-4 py-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Add Slot
        </button>
      </form>
      {message && <p className="mt-4 text-center text-green-600">{message}</p>}
    </div>
  );
}

export default CreateSlot;
