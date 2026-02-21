import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import deviceReducer from './slices/deviceSlice'
import usageReducer from './slices/usageSlice'
import paymentReducer from './slices/paymentSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    devices: deviceReducer,
    usage: usageReducer,
    payment: paymentReducer,
  },
  devTools: import.meta.env.DEV,
})
