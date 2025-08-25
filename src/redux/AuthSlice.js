import { MMKV } from 'react-native-mmkv';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getOtpForgotPassword, Login, Register, RegisterSetPin, RegisterVerifyOtp, updateForgotPassword, updateProfile, verifyForgotPassword } from '../api/AuthProvider';
const storage = new MMKV();
// Initial state
const initialState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  message: null,
  userInfo: {},
};

// Async Thunks LoginSlice
export const LoginSlice = createAsyncThunk(
  'auth/LoginSlice',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await Login(credentials);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const RegisterSlice = createAsyncThunk(
  'auth/RegisterSlice',
  async (registerData, { rejectWithValue }) => {
    try {
      const response = await Register(registerData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// VERIFY REGISTER OTP
export const RegisterVerifyOtpSlice = createAsyncThunk(
  'auth/RegisterVerifyOtpSlice',
  async (verifyOtpData, { rejectWithValue }) => {
    try {
      const response = await RegisterVerifyOtp(verifyOtpData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);


export const RegisterSetPinSlice = createAsyncThunk(
  'auth/RegisterSetPinSlice',
  async (pinData, { rejectWithValue }) => {
    try {
      const response = await RegisterSetPin(pinData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const updateProfileSlice = createAsyncThunk(
  'auth/updateProfileSlice',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await updateProfile(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// FORGOT PASSWORD GET OTP
export const getOtpForgotPasswordSlice = createAsyncThunk(
  'auth/getOtpForgotPasswordSlice',
  async (mobile, { rejectWithValue }) => {
    try {
      const response = await getOtpForgotPassword(mobile);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
// FORGOT PASSWORD VERIFY OTP
export const verifyForgotPasswordSlice = createAsyncThunk(
  'auth/verifyForgotPasswordSlice',
  async (verfyOtpForgotPassData, { rejectWithValue }) => {
    try {
      const response = await verifyForgotPassword(verfyOtpForgotPassData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// FORGOT PASSWORD UPDATE
export const updateForgotPasswordSlice = createAsyncThunk(
  'auth/verifyForgotPasswordSlice',
  async (verfyOtpForgotPassData, { rejectWithValue }) => {
    try {
      const response = await updateForgotPassword(verfyOtpForgotPassData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// AUTH SLICE

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {},
});

export const { } = authSlice.actions;
export default authSlice.reducer;
