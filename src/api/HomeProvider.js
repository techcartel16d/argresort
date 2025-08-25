import api from './axiosConfig';
export const HomePage = async () => {
    try {
        const response = await api.get(`/home_page`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
export const getPools = async () => {
    try {
        const response = await api.get(`/get_pools`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
export const getPoolSchedual = async (id) => {
    try {
        const response = await api.get(`/get_schedules/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
export const getPoolSchedualByDate = async ({ id, date }) => {
    try {
        const response = await api.get(`/schedules_by_date/${id}/${date}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
export const bookOrder = async (orderData) => {
    try {
        const response = await api.post(`/order_submit`, orderData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// payment response
export const paymentResponse = async (paymentData) => {
    try {
        const response = await api.post(`/payment_response`, paymentData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
export const getBookingHistory = async () => {
    try {
        const response = await api.get(`/all-order`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};


export const getBookingDetailsById = async (id) => {
    try {
        const response = await api.get(`/booking-detail/${id}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// ADD WALLET 
export const addWallet = async (amount) => {
    try {
        const response = await api.post(`/add_amount`, { amount });
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// WALLET PAYMENT RESPONSE
export const walletPaymentReponse = async (paymentResponse) => {
    try {
        const response = await api.post(`/wallet_payment_response`, paymentResponse);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
// WALLET HISTORY
export const walletHistory = async () => {
    try {
        const response = await api.get(`/all-wallet-historey`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};


export const getSocialMediaLink = async () => {
    try {
        const response = await api.get(`/social-media-link`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
// GET TERMS AND CONDITION API
export const getTermsAndCondition = async () => {
    try {
        const response = await api.get(`/terms-and-conditions`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// GET TERMS AND CONDITION API
export const getPrivacyPolicy = async () => {
    try {
        const response = await api.get(`/privacy-policy`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};


// GET TERMS AND CONDITION API
export const getHelpAndSupport = async () => {
    try {
        const response = await api.get(`/help-center`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};

// GET NOTIFICATION API
export const getNotification = async () => {
    try {
        const response = await api.get(`/get_notification`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};



// payment logout
export const logout = async () => {
    try {
        const response = await api.post(`/logout`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};
