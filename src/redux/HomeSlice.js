import { MMKV } from 'react-native-mmkv';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { addWallet, bookOrder, getBookingDetailsById, getBookingHistory, getHelpAndSupport, getNotification, getPools, getPoolSchedual, getPoolSchedualByDate, getPrivacyPolicy, getSocialMediaLink, getTermsAndCondition, HomePage, logout, paymentResponse, walletHistory, walletPaymentReponse } from '../api/HomeProvider';
const storage = new MMKV();
// Initial state
const initialState = {

};

// Async Thunks LoginSlice
export const HomeSlice = createAsyncThunk(
  'auth/HomeSlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await HomePage();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const getPoolSlice = createAsyncThunk(
  'auth/getPoolSlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPools();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const getPoolSchedualSlice = createAsyncThunk(
  'auth/getPoolSchedualSlice',
  async (id, { rejectWithValue }) => {
    try {
      const response = await getPoolSchedual(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const getPoolSchedualByDateSlice = createAsyncThunk(
  'auth/getPoolSchedualByDateSlice',
  async ({ id, date }, { rejectWithValue }) => {
    try {
      const response = await getPoolSchedualByDate({ id, date });
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const bookOrderSlice = createAsyncThunk(
  'auth/bookOrderSlice',
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await bookOrder(orderData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const paymentResponseSlice = createAsyncThunk(
  'auth/paymentResponseSlice',
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await paymentResponse(paymentData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);


// GET BOOKING HISTORU
export const getBookingHistorySlice = createAsyncThunk(
  'auth/paymentResponseSlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getBookingHistory();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);


// GET BOOKING HISTORU
export const getBookingDetailsByIdSlice = createAsyncThunk(
  'auth/paymentResponseSlice',
  async (id, { rejectWithValue }) => {
    try {
      const response = await getBookingDetailsById(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
// ADD WALLET 
export const addWalletSlice = createAsyncThunk(
  'auth/addWalletSlice',
  async ({ amount }, { rejectWithValue }) => {
    try {
      const response = await addWallet(amount);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// WALLET  
export const walletPaymentReponseSlice = createAsyncThunk(
  'auth/walletPaymentReponseSlice',
  async (paymentResponse, { rejectWithValue }) => {
    try {
      const response = await walletPaymentReponse(paymentResponse);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
// WALLET  HISTORY
export const walletHistorySlice = createAsyncThunk(
  'auth/walletHistorySlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await walletHistory();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// get social media link
export const getSocialMediaLinksSlice = createAsyncThunk(
  'auth/walletHistorySlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getSocialMediaLink();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
// get terms and condition
export const getTermsAndConditionSlice = createAsyncThunk(
  'auth/getTermsAndConditionSlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getTermsAndCondition();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// get terms and condition
export const getPrivacyPolicySlice = createAsyncThunk(
  'auth/getPrivacyPolicySlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPrivacyPolicy();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
// help and support slice
export const getHelpAndSupportSlice = createAsyncThunk(
  'auth/getPrivacyPolicySlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getHelpAndSupport();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);         

// get notification 
export const getNotificationSlice = createAsyncThunk(
  'auth/getPrivacyPolicySlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getNotification();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);         




// Logout slice
export const logoutSlice = createAsyncThunk(
  'auth/paymentResponseSlice',
  async (_, { rejectWithValue }) => {
    try {
      const response = await logout();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

// AUTH SLICE

const homeSlice = createSlice({
  name: 'home',
  initialState,

  reducers: {},
});

export const { } = homeSlice.actions;
export default homeSlice.reducer;
