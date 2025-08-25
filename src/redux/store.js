import { configureStore } from '@reduxjs/toolkit';

import auth from './AuthSlice';
import home from './HomeSlice';
import user from './UserSlice'
const store = configureStore({
  reducer: {
    auth: auth,
    home,
    user
  },
});

export default store;
