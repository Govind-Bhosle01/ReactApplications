import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Helper function to check token and role
const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken');
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

// Fetch all appointments
export const fetchAppointments = createAsyncThunk(
  'appointments/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const headers = getAuthHeaders();
      const response = await axios.get('http://localhost:9090/api/appointments/getall', { headers });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch appointments');
    }
  }
);

// Fetch appointments by doctor
export const fetchAppointmentsByDoctor = createAsyncThunk(
  'appointments/fetchByDoctor',
  async (_, { rejectWithValue }) => {
    try {
      const headers = getAuthHeaders();
      const doctorId = localStorage.getItem('userid');
      if (!doctorId) {
        return rejectWithValue('Doctor ID not found in localStorage');
      }
      const response = await axios.get(`http://localhost:9090/api/appointments/getall/${doctorId}`, {
        headers,
      });
      console.log(response.data)
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch appointments');
    }
  }
);

// Add appointment
export const addAppointment = createAsyncThunk(
  'appointments/add',
  async (appointment, { rejectWithValue }) => {
    console.log("Hellloooo",appointment)
    try {
      const headers = getAuthHeaders();
      const id = appointment.doctorId;
      const response = await axios.post(
        `http://localhost:9090/api/appointments/create?drid=${id}`,
        appointment,
        { headers }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to add appointment'
      );
    }
  }
);

// Update appointment
export const updateAppointment = createAsyncThunk(
  'appointments/update',
  async ({ id, appointment }, { rejectWithValue }) => {
    try {
      const headers = getAuthHeaders();
      const response = await axios.patch(
  `http://localhost:9090/api/appointments/update/${id}`,
  appointment,
  { headers }
);

      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update appointment');
    }
  }
);

// Delete appointment
export const deleteAppointment = createAsyncThunk(
  'appointments/delete',
  async (id, { rejectWithValue }) => {
    try {
      const headers = getAuthHeaders();
      await axios.delete(`http://localhost:9090/api/appointments/delete/${id}`, { headers });
      return id;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to delete appointment');
    }
  }
);

// Update appointment status (Accept or Reject)
export const updateAppointmentStatus = createAsyncThunk(
  'appointments/updateStatus',
  async (appointment, { rejectWithValue }) => {
    try {
      const headers = getAuthHeaders();
      const response = await axios.put(
        `http://localhost:9090/api/appointments/update/${appointment.id}`,
        appointment,
        { headers }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update appointment status');
    }
  }
);




// Slice setup
const appointmentSlice = createSlice({
  name: 'appointments',
  initialState: {
    appointments: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAppointments.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload;
      })
      .addCase(fetchAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAppointmentsByDoctor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAppointmentsByDoctor.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload;
      })
      .addCase(fetchAppointmentsByDoctor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addAppointment.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments.push(action.payload);
      })
      .addCase(updateAppointment.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.appointments.findIndex((apt) => apt.id === action.payload.id);
        if (index !== -1) {
          state.appointments[index] = action.payload;
        }
      })
      .addCase(deleteAppointment.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = state.appointments.filter((apt) => apt.id !== action.payload);
      })
      .addCase(updateAppointmentStatus.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.appointments.findIndex((apt) => apt.id === action.payload.id);
        if (index !== -1) {
          state.appointments[index] = action.payload;
        }
      })
      .addCase(updateAppointmentStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default appointmentSlice.reducer;
