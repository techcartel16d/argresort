import api from './axiosConfig';
export const Login = async (credentials) => {
  try {
    const response = await api.post(`/user_login`, credentials);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
export const Register = async (registerData) => {
  try {
    const response = await api.post(`/user_register`, registerData);
    return response.data;
  } catch (error) {
    console.log("error authprovider", error)
    throw error.response?.data || error.message;
  }
};


export const RegisterVerifyOtp = async (verifyOtpData) => {
  try {
    const response = await api.post(`/verify_register_otp`, verifyOtpData);
    return response.data;
  } catch (error) {
    console.log("error authprovider", error)
    throw error.response?.data || error.message;
  }
};
export const RegisterSetPin = async (pinSetData) => {
  try {
    const response = await api.post(`/set_pin`, pinSetData);
    return response.data;
  } catch (error) {
    console.log("error authprovider", error)
    throw error.response?.data || error.message;
  }
};
export const updateProfile = async (userData) => {
  try {
    const response = await api.post(`/update_profile`, userData);
    return response.data;
  } catch (error) {
    console.log("error authprovider", error)
    throw error.response?.data || error.message;
  }
};

// FORGOT PASSWORD GET OTP
export const getOtpForgotPassword = async (mobile) => {
  try {
    const response = await api.post(`/get_otp_for_forget_password`, mobile);
    return response.data;
  } catch (error) {
    console.log("error authprovider", error)
    throw error.response?.data || error.message;
  }
};
// FORGOT PASSWORD GET OTP
export const verifyForgotPassword = async (verifyOtpData) => {
  try {
    const response = await api.post(`/verify_otp`, verifyOtpData);
    return response.data;
  } catch (error) {
    console.log("error authprovider", error)
    throw error.response?.data || error.message;
  }
};

// FORGOT PASSWORD GET OTP
export const updateForgotPassword = async (updatePasswordData) => {
  console.log("updatePasswordData", updatePasswordData)
  try {
    const response = await api.post(`/update_password`, updatePasswordData);
    return response.data;
  } catch (error) {
    console.log("error authprovider", error)
    throw error.response?.data || error.message;
  }
};
