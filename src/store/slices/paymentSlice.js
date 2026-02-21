import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { paymentService, loadRazorpayScript, openRazorpayCheckout } from '../../services/paymentService'
import { fetchCurrentUser } from './authSlice'

// ─── Thunks ─────────────────────────────────────────────────────────────────

export const initiatePayment = createAsyncThunk(
  'payment/initiatePayment',
  async ({ plan, billingCycle }, thunkAPI) => {
    try {
      await loadRazorpayScript()

      const { data } = await paymentService.createOrder({ plan, billingCycle })

      const paymentResult = await openRazorpayCheckout({
        orderId: data.orderId,
        amount: data.amount,
        currency: data.currency,
        keyId: data.keyId,
        user: data.user,
        plan,
        billingCycle,
      })

      const { data: verifyData } = await paymentService.verifyPayment(paymentResult)

      // Refresh user so plan updates in UI
      thunkAPI.dispatch(fetchCurrentUser())

      return verifyData
    } catch (err) {
      if (err.message === 'PAYMENT_DISMISSED') {
        return thunkAPI.rejectWithValue({ message: 'Payment cancelled.', dismissed: true })
      }
      const payload = err.response?.data || { message: err.message || 'Payment failed.' }
      return thunkAPI.rejectWithValue(payload)
    }
  }
)

export const fetchSubscription = createAsyncThunk(
  'payment/fetchSubscription',
  async (_, thunkAPI) => {
    try {
      const { data } = await paymentService.getSubscription()
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || { message: 'Failed to fetch subscription.' })
    }
  }
)

export const cancelSubscription = createAsyncThunk(
  'payment/cancelSubscription',
  async (_, thunkAPI) => {
    try {
      const { data } = await paymentService.cancelSubscription()
      thunkAPI.dispatch(fetchSubscription())
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || { message: 'Failed to cancel subscription.' })
    }
  }
)

// ─── Slice ──────────────────────────────────────────────────────────────────

const paymentSlice = createSlice({
  name: 'payment',
  initialState: {
    subscription: null,
    loading: false,
    subscriptionLoading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearPaymentError(state) {
      state.error = null
    },
    clearPaymentSuccess(state) {
      state.successMessage = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initiatePayment.pending, (state) => {
        state.loading = true
        state.error = null
        state.successMessage = null
      })
      .addCase(initiatePayment.fulfilled, (state) => {
        state.loading = false
        state.successMessage = 'Payment successful! Your plan has been upgraded.'
      })
      .addCase(initiatePayment.rejected, (state, action) => {
        state.loading = false
        if (!action.payload?.dismissed) {
          state.error = action.payload?.message || 'Payment failed.'
        }
      })

    builder
      .addCase(fetchSubscription.pending, (state) => {
        state.subscriptionLoading = true
      })
      .addCase(fetchSubscription.fulfilled, (state, action) => {
        state.subscriptionLoading = false
        state.subscription = action.payload.subscription
      })
      .addCase(fetchSubscription.rejected, (state) => {
        state.subscriptionLoading = false
      })

    builder
      .addCase(cancelSubscription.fulfilled, (state) => {
        state.successMessage = 'Subscription cancelled. Access continues until period end.'
      })
      .addCase(cancelSubscription.rejected, (state, action) => {
        state.error = action.payload?.message || 'Failed to cancel subscription.'
      })
  },
})

export const { clearPaymentError, clearPaymentSuccess } = paymentSlice.actions
export default paymentSlice.reducer
