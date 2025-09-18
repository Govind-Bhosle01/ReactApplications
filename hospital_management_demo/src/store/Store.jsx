
import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/authSlice';
import doctorReducer from '../features/DoctorSlice'
import appointmentReducer from '../features/AppointmentSlice'
import patientReducer from '../features/PatientSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    doctors: doctorReducer,
    appointments: appointmentReducer,
    patients: patientReducer,
  }
});

export default store;
