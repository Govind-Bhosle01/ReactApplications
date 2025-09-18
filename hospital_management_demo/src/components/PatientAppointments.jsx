import React, { useEffect, useState } from 'react';
import axios from 'axios';

const PatientAppointments = ({ patientId }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      const patientId= localStorage.getItem('userid')
          if (!patientId) return;
      try {
        const token = localStorage.getItem('authToken');
        const uid=localStorage.getItem('userid')
        console.log(uid)
        const response = await axios.get(
          `http://localhost:9090/api/patients/${patientId}/appointments`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
      setAppointments(response.data);
       // console.log(appointments)
        console.log(response)
      } catch (err) {
        setError(err.message || 'Failed to fetch appointments.');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [patientId]);

  return (
    <div className="p-6">
  <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
    Your Appointments {patientId}
  </h2>

  {loading && <p className="text-gray-600">Loading appointments...</p>}
  {error && <p className="text-red-500">{error}</p>}

  {!loading && !error && (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left font-semibold">ID</th>
            <th className="px-4 py-2 text-left font-semibold">Date</th>
            <th className="px-4 py-2 text-left font-semibold">Time</th>
            <th className="px-4 py-2 text-left font-semibold">Doctor</th>
            <th className="px-4 py-2 text-left font-semibold">Status</th>
            <th className="px-4 py-2 text-left font-semibold">Reason</th>
            <th className="px-4 py-2 text-left font-semibold">Precaution</th>
            <th className="px-4 py-2 text-left font-semibold">Location</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">

          {appointments.map(appt => (
    
            <tr key={appt.id}>
              <td className="px-4 py-2">{appt.id}</td>
              <td className="px-4 py-2">{appt.date || '—'}</td>
              <td className="px-4 py-2">{appt.time || '—'}</td>
              <td className="px-4 py-2">{appt.doctorName || '—'}</td>
         <td className="px-4 py-2 font-semibold">
  {appt.status === 'SCHEDULED' ? (
    <span className="text-green-600">✅ Scheduled</span>
  ) : appt.status === 'REJECTED' ? (
    <span className="text-red-600">❌ Cancelled</span>
  ) : (
    <span className="text-yellow-600">🕒 Pending</span>
  )}
</td>
              <td className="px-4 py-2">{appt.reason || '—'}</td>
              <td className="px-4 py-2">{appt.precaution || '—'}</td>
              <td className="px-4 py-2">{appt.location || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</div>
  
  );
};

export default PatientAppointments;
