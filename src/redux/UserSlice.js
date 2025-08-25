import { MMKV } from 'react-native-mmkv';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getUserProfileData } from '../api/UserProvider';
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
export const getUserProfileSlice = createAsyncThunk(
  'auth/LoginSlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserProfileData();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);


// AUTH SLICE

const userSlice = createSlice({
  name: 'user',
  initialState,

  reducers: {},
});

export const { } = userSlice.actions;
export default userSlice.reducer;
