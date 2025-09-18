import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatients, updatePatient, deletePatient } from '../features/PatientSlice';
import { toast } from 'react-toastify';

const PatientTable = () => {
  const dispatch = useDispatch();
  const { patients, loading, error } = useSelector(state => state.patients);

  const [currentPage, setCurrentPage] = useState(1);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const patientsPerPage = 5;
  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = patients.slice(indexOfFirstPatient, indexOfLastPatient);
  const totalPages = Math.ceil(patients.length / patientsPerPage);

  useEffect(() => {
    dispatch(fetchPatients());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      dispatch(deletePatient(id));
      toast.success('Patient deleted successfully.');
    }
  };

  const handleEditOpen = (patient) => {
    setSelectedPatient(patient);
    setEditModalOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedPatient = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      age: formData.get('age'),
      gender: formData.get('gender'),
      email: formData.get('email'),
    };
    dispatch(updatePatient({ id: selectedPatient.id, patientData: updatedPatient }));
    setEditModalOpen(false);
    toast.success('Patient updated successfully.');
  };

  return (
    <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen">
      {loading && <p className="text-center text-gray-600 text-lg">Loading patient data...</p>}
      {error && <p className="text-center text-red-500 text-lg">Error: {error}</p>}
      {!loading && patients.length === 0 && (
        <p className="text-center text-gray-500 text-lg">No patients found.</p>
      )}

      {!loading && currentPatients.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-blue-300 bg-white shadow-md rounded-lg">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="py-3 px-5 text-left">ID</th>
                  <th className="py-3 px-5 text-left">Name</th>
                  <th className="py-3 px-5 text-left">Age</th>
                  <th className="py-3 px-5 text-left">Gender</th>
                  <th className="py-3 px-5 text-left">Email</th>
                  <th className="py-3 px-5 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentPatients.map(patient => (
                  <tr key={patient.id} className="hover:bg-blue-50 border-b">
                    <td className="py-3 px-5">{patient.id}</td>
                    <td className="py-3 px-5">{patient.firstName} {patient.lastName}</td>
                    <td className="py-3 px-5">{patient.age}</td>
                    <td className="py-3 px-5">{patient.gender}</td>
                    <td className="py-3 px-5">{patient.email}</td>
                    <td className="py-3 px-5 space-x-2">
                      <button
                        onClick={() => handleEditOpen(patient)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDelete(patient.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-center items-center gap-3">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span className="text-lg font-semibold text-blue-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* Edit Modal */}
      {editModalOpen && selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-10">
          <form
            onSubmit={handleEditSubmit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
          >
            <h2 className="text-2xl mb-4 text-blue-700 font-bold">Edit Patient</h2>

            <input type="text" name="firstName" defaultValue={selectedPatient.firstName} placeholder="First Name" className="w-full p-2 mb-3 border rounded" required />
            <input type="text" name="lastName" defaultValue={selectedPatient.lastName} placeholder="Last Name" className="w-full p-2 mb-3 border rounded" required />
            <input type="number" name="age" defaultValue={selectedPatient.age} placeholder="Age" className="w-full p-2 mb-3 border rounded" required />
            <input type="email" name="email" defaultValue={selectedPatient.email} placeholder="Email" className="w-full p-2 mb-3 border rounded" required />

            <div className="flex justify-between">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
              <button type="button" onClick={() => setEditModalOpen(false)} className="px-4 py-2 rounded border text-gray-700 hover:bg-gray-100">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default PatientTable;
