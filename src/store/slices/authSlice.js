import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authService } from '../../services/authService'
import { getDeviceInfo } from '../../services/deviceFingerprint'

// ─── Thunks ─────────────────────────────────────────────────────────────────

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }, thunkAPI) => {
    try {
      const deviceInfo = await getDeviceInfo()
      const { data } = await authService.register({
        name,
        email,
        password,
        ...deviceInfo,
      })
      localStorage.setItem('wingai_token', data.accessToken)
      return data
    } catch (err) {
      const payload = err.response?.data || { message: 'Registration failed.' }
      return thunkAPI.rejectWithValue(payload)
    }
  }
)

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, thunkAPI) => {
    try {
      const deviceInfo = await getDeviceInfo()
      const { data } = await authService.login({
        email,
        password,
        ...deviceInfo,
      })
      localStorage.setItem('wingai_token', data.accessToken)
      return data
    } catch (err) {
      const payload = err.response?.data || { message: 'Login failed.' }
      return thunkAPI.rejectWithValue(payload)
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, thunkAPI) => {
    try {
      await authService.logout()
    } catch {
      // Logout even if API call fails
    } finally {
      localStorage.removeItem('wingai_token')
    }
  }
)

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, thunkAPI) => {
    try {
      const { data } = await authService.getMe()
      return data
    } catch (err) {
      localStorage.removeItem('wingai_token')
      return thunkAPI.rejectWithValue(err.response?.data || { message: 'Session expired.' })
    }
  }
)

// ─── Slice ──────────────────────────────────────────────────────────────────

const initialState = {
  user: null,
  accessToken: localStorage.getItem('wingai_token') || null,
  isAuthenticated: false,
  loading: false,
  initialLoading: true, // true until first fetchCurrentUser resolves
  error: null,
  deviceLimitError: null, // { activeDevices, limit, plan }
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null
      state.deviceLimitError = null
    },
    clearDeviceLimitError(state) {
      state.deviceLimitError = null
    },
    setToken(state, action) {
      state.accessToken = action.payload
      localStorage.setItem('wingai_token', action.payload)
    },
  },
  extraReducers: (builder) => {
    // ─── Register ────────────────────────────────────────────────────
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.accessToken = action.payload.accessToken
        state.error = null
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'Registration failed.'
      })

    // ─── Login ───────────────────────────────────────────────────────
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.deviceLimitError = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.accessToken = action.payload.accessToken
        state.error = null
        state.deviceLimitError = null
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        if (action.payload?.code === 'DEVICE_LIMIT_EXCEEDED') {
          state.deviceLimitError = {
            activeDevices: action.payload.activeDevices,
            limit: action.payload.limit,
            plan: action.payload.plan,
            message: action.payload.message,
          }
        } else {
          state.error = action.payload?.message || 'Login failed.'
        }
      })

    // ─── Logout ──────────────────────────────────────────────────────
    builder.addCase(logoutUser.fulfilled, (state) => {
      state.user = null
      state.accessToken = null
      state.isAuthenticated = false
      state.error = null
      state.deviceLimitError = null
    })

    // ─── Fetch Current User ──────────────────────────────────────────
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.initialLoading = true
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.initialLoading = false
        state.isAuthenticated = true
        state.user = action.payload.user
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.initialLoading = false
        state.isAuthenticated = false
        state.user = null
        state.accessToken = null
      })
  },
})

export const { clearError, clearDeviceLimitError, setToken } = authSlice.actions
export default authSlice.reducer
