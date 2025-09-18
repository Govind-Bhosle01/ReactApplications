import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import store from './store/store';
import Login from './components/Login';
import Services from './components/Services';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import RegistrationForm from './components/RegistrationForm';
import AdminDashboard from './components/AdminDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import PatientDashboard from './components/PatientDashboard';
import BookAppointment from './components/BookAppointment';
import AddDoctorForm from './components/AddDoctorForm';
import AppointmentTable from './components/AppointmentTables';
import DoctorTable from './components/DoctorTable';
import PatientAppointments from './components/PatientAppointments';
import PatientTable from './components/PatientTable';
import HospitalReportPage from './components/HospitalReportPage';
import HospitalLanding from './components/HospitalLanding';
import ContactUs from './components/ContactUs';
import AllDoctors from './components/AllDoctors';
import CreateSlot from './components/CreateSlot';
import GenerateBill from './components/GenerateBill';

// Protect based on token
function ProtectedRoute({ children }) {
  const token = useSelector((state) => state.auth.token) || localStorage.getItem('authToken');
  return token ? children : <Navigate to="/login" replace />;
}

// Protect based on role & token
function RoleBasedRoute({ allowedRoles, children }) {
  const token = useSelector((state) => state.auth.token) || localStorage.getItem('authToken');
  const role = localStorage.getItem('userRole');
  const isAuthorized = token && allowedRoles.some(r => role?.includes(r));
  return isAuthorized ? children : <Navigate to="/login" replace />;
}


function AppRoutes() {
  const role = localStorage.getItem('userRole');

  // Dynamically redirect /dashboard based on role
  const getDashboardRoute = () => {
    if (role?.includes('ADMIN')) return <Navigate to="/admindashboard" replace />;
    if (role?.includes('DOCTOR')) return <Navigate to="/doctordashboard" replace />;
    if (role?.includes('PATIENT')) return <Navigate to="/patientdashboard" replace />;
    return <Navigate to="/login" replace />;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <HospitalLanding />
          </>
        } />
        <Route path="/login" element={
          <>
            <Navbar />
            <Login />
          </>
        } />

        <Route path="/register" element={
          <>
            <Navbar />
            <RegistrationForm />
          </>
        } />
        <Route path="/services" element={
          <>
            <Navbar />
            <Services />
          </>
        } />
        <Route path="/bookappintment" element={
          <>
            <Navbar />
            <BookAppointment />
          </>
        } />
        <Route path="/patientappointments" element={
          <>
            <Navbar />
            <AppointmentTable />
          </>
        } />
        <Route path="/appointments" element={
          <>
            <AdminDashboard />
            <AppointmentTable />
          </>

        } />
        <Route path="/appointment" element={
          <>
            <DoctorDashboard />
            <AppointmentTable />
          </>
        } />

        <Route path="/generatebill" element={
          <>
          <Navbar/>
          <GenerateBill />
          </>
          
          } />


        <Route path="/addslot" element={
          <>
            <DoctorDashboard />
            <CreateSlot />
          </>
        } />
        <Route path="/allPatients" element={
          <><AdminDashboard />
            <PatientTable /></>
        }
        />
        <Route path="/reports" element={<><Navbar /><HospitalReportPage /></>} />
        <Route path="/viewpatient" element={<><DoctorDashboard /><PatientTable /></>} />

        <Route path="/AddDoctor" element={
          <>
            <AdminDashboard />
            <AddDoctorForm />

          </>
        } />

        <Route path="/viewpatientappointments" element={
          <>
            <PatientDashboard />
            <PatientAppointments />
          </>
        }
        />
        <Route path="/contact" element={
          <>
            <Navbar />
            <ContactUs />
          </>
        }
        />
        <Route path="/showdrs" element={
          <>
            <Navbar />
            <AllDoctors />
          </>
        }
        />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            {getDashboardRoute()}
          </ProtectedRoute>
        } />

        <Route path="/admindashboard" element={<AdminDashboard />}>
          <Route path="allDoctors" element={<DoctorTable />} /></Route>
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/doctordashboard" element={<DoctorDashboard />} />
        <Route path="/patientdashboard" element={<PatientDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}


function App() {
  return (
    <Provider store={store}>
      <AppRoutes />
    </Provider>
  );
}

export default App;
