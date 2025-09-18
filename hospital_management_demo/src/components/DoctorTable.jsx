import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchdoctors, updateDoctor, deleteDoctor } from '../features/DoctorSlice';
import AddDoctorForm from './AddDoctorForm';
import { toast } from 'react-toastify';

const DoctorTable = () => {
  const dispatch = useDispatch();
  const { doctors, loading, error } = useSelector((state) => state.doctors);

  const [currentPage, setCurrentPage] = useState(1);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctorsPerPage = 5;
  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = doctors.slice(indexOfFirstDoctor, indexOfLastDoctor);
  const totalPages = Math.ceil(doctors.length / doctorsPerPage);

  useEffect(() => {
    dispatch(fetchdoctors());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      dispatch(deleteDoctor(id));
      toast.success('Doctor deleted successfully.')
    }
  };

  const handleEditOpen = (doctor) => {
    setSelectedDoctor(doctor);
    setEditModalOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedDoctor = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      speciality: formData.get('speciality'),
      contact: formData.get('contact'),
      email: formData.get('email'),
    };
    dispatch(updateDoctor({ id: selectedDoctor.id, doctorData: updatedDoctor }));
    setEditModalOpen(false);
    toast.success('Doctor Updated sucessfully')
  };

  const handleAddClose = () => setAddModalOpen(false);

  return (
    <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen">
      {/* <h2 className="text-4xl font-extrabold text-center text-blue-700 mb-8">👨‍⚕️ Doctor Directory</h2> */}

      {loading && <p className="text-center text-gray-600 text-lg">Loading doctor data...</p>}
      {error && <p className="text-center text-red-500 text-lg">Error: {error}</p>}
      {!loading && doctors.length === 0 && (
        <p className="text-center text-gray-500 text-lg">No doctors found.</p>
      )}

      {!loading && currentDoctors.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-blue-300 bg-white shadow-md rounded-lg">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="py-3 px-5 text-left">ID</th>
                  <th className="py-3 px-5 text-left">Name</th>
                  <th className="py-3 px-5 text-left">Specialization</th>
                  <th className="py-3 px-5 text-left">Phone</th>
                  <th className="py-3 px-5 text-left">Email</th>
                  <th className="py-3 px-5 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentDoctors.map((doc) => (
                  <tr key={doc.id} className="hover:bg-blue-50 border-b">
                    <td className="py-3 px-5">{doc.id}</td>
                    <td className="py-3 px-5">{doc.firstName} {doc.lastName}</td>
                    <td className="py-3 px-5">{doc.speciality}</td>
                    <td className="py-3 px-5">{doc.contact}</td>
                    <td className="py-3 px-5">{doc.email}</td>
                    <td className="py-3 px-5 space-x-2">
                      <button
                        onClick={() => handleEditOpen(doc)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md transition duration-200"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition duration-200"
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

      {/*  Edit Modal */}
      {editModalOpen && selectedDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-10">
          <form
            onSubmit={handleEditSubmit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
          >
            <h2 className="text-2xl mb-4 text-blue-700 font-bold">Edit Doctor</h2>

            <input type="text" name="firstName" defaultValue={selectedDoctor.firstName} placeholder="First Name" className="w-full p-2 mb-3 border rounded" required />
            <input type="text" name="lastName" defaultValue={selectedDoctor.lastName} placeholder="Last Name" className="w-full p-2 mb-3 border rounded" required />
            <input type="text" name="speciality" defaultValue={selectedDoctor.speciality} placeholder="Speciality" className="w-full p-2 mb-3 border rounded" required />
            <input type="text" name="contact" defaultValue={selectedDoctor.contact} placeholder="Contact" className="w-full p-2 mb-3 border rounded" required />
            <input type="email" name="email" defaultValue={selectedDoctor.email} placeholder="Email" className="w-full p-2 mb-3 border rounded" required />

            <div className="flex justify-between">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
              <button type="button" onClick={() => setEditModalOpen(false)} className="px-4 py-2 rounded border text-gray-700 hover:bg-gray-100">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/*  Add Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl relative">
            <button
              onClick={handleAddClose}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-xl font-bold"
            >
              &times;
            </button>
            <AddDoctorForm onClose={handleAddClose} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorTable;
