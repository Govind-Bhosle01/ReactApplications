import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = 'http://localhost:9090';

// LOGIN THUNK
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
      //alert(response.data.id)
      if (!response.data || !response.data.token) {
        throw new Error("Login failed: Token not received.");
      }

      const { token, expiresIn, role , id} = response.data;
      localStorage.setItem('authToken', token);
      localStorage.setItem('expiresIn', expiresIn);
      localStorage.setItem('userRole', role);
      localStorage.setItem('userid',id);
     
      //localStorage.setItem('id',role.id)

      return { token, expiresIn, role, id };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// REGISTER THUNK
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData, thunkAPI) => {
    try {
      const response = await axios.post(`${BASE_URL}/auth/signup`, userData);

      if (!response.data || typeof response.data !== 'object') {
        throw new Error("Registration failed: No valid user data returned.");
      }

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// SLICE
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: '',
    expiresIn: '',
    role: '',
    userInfo: null,
    status: 'idle',
    error: ''
  },
  reducers: {
    logout(state) {
      state.token = '';
      state.expiresIn = '';
      state.role = '';
      state.userInfo = null;
      localStorage.removeItem('authToken');
      localStorage.removeItem('expiresIn');
      localStorage.removeItem('userRole');
    }
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = '';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'success';
        state.token = action.payload.token;
        state.expiresIn = action.payload.expiresIn;
        state.role = action.payload.role;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Login failed.';
      })

      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.status = 'registering';
        state.error = '';
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'registered';
        state.userInfo = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Registration failed.';
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
