import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAppointments,
  deleteAppointment,
  updateAppointmentStatus,
  fetchAppointmentsByDoctor,
} from '../features/AppointmentSlice';

const AppointmentTable = () => {
  const dispatch = useDispatch();

  const { appointments, loading: aptLoading, error: aptError } = useSelector(
    (state) => state.appointments
  );

  useEffect(() => {
   // dispatch(fetchAppointments());
    dispatch(fetchAppointmentsByDoctor());
    console.log(appointments)
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Delete this appointment?')) {
      dispatch(deleteAppointment(id));
    }
  };

 const handleStatusUpdate = (id, newStatus) => {
  const appointmentToUpdate = appointments.find((apt) => apt.id === id);
  if (!appointmentToUpdate) return;

  const updatedAppointment = {
    ...appointmentToUpdate,
    status: newStatus,
  };

  dispatch(updateAppointmentStatus(updatedAppointment));
};

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8 text-indigo-700">📅 Appointments</h2>

      {aptLoading && <p className="text-center text-gray-600">Loading...</p>}
      {aptError && <p className="text-center text-red-500">Error: {aptError}</p>}

      {!aptLoading && appointments.length === 0 ? (
        <p className="text-center text-gray-500">No appointments found.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Time</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Reason</th>
                <th className="px-4 py-3 text-left">Precaution</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{apt.id}</td>
                  <td className="px-4 py-2">{apt.date}</td>
                  <td className="px-4 py-2">{apt.time}</td>
                  <td className="px-4 py-2 font-semibold">
                    {apt.status === 'SCHEDULED' ? (
                      <span className="text-green-600">✅ Scheduled</span>
                    ) : apt.status === 'REJECTED' ? (
                      <span className="text-red-600">❌ Rejected by Doctor</span>
                    ) : (
                      <span className="text-yellow-600">🕒 Pending</span>
                    )}
                  </td>
                  <td className="px-4 py-2">{apt.reason}</td>
                  <td className="px-4 py-2">{apt.precaution}</td>
                  <td className="px-4 py-2">
                    <div className="flex flex-wrap gap-2">
                      {apt.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(apt.id, 'SCHEDULED')}
                            className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(apt.id, 'REJECTED')}
                            className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleDelete(apt.id)}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 rounded text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AppointmentTable;
