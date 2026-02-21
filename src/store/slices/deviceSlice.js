import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { deviceService } from '../../services/authService'

// ─── Thunks ─────────────────────────────────────────────────────────────────

export const fetchDevices = createAsyncThunk(
  'devices/fetchDevices',
  async (_, thunkAPI) => {
    try {
      const { data } = await deviceService.getDevices()
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || { message: 'Failed to fetch devices.' })
    }
  }
)

export const revokeDevice = createAsyncThunk(
  'devices/revokeDevice',
  async (machineId, thunkAPI) => {
    try {
      const { data } = await deviceService.revokeSessions(machineId)
      // Refresh device list after revoke
      thunkAPI.dispatch(fetchDevices())
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || { message: 'Failed to revoke device.' })
    }
  }
)

export const removeDevice = createAsyncThunk(
  'devices/removeDevice',
  async (machineId, thunkAPI) => {
    try {
      const { data } = await deviceService.removeDevice(machineId)
      thunkAPI.dispatch(fetchDevices())
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || { message: 'Failed to remove device.' })
    }
  }
)

// ─── Slice ──────────────────────────────────────────────────────────────────

const deviceSlice = createSlice({
  name: 'devices',
  initialState: {
    devices: [],
    limits: { maxDevices: 1, currentCount: 0 },
    loading: false,
    error: null,
  },
  reducers: {
    clearDeviceError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDevices.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchDevices.fulfilled, (state, action) => {
        state.loading = false
        state.devices = action.payload.devices
        state.limits = action.payload.limits
      })
      .addCase(fetchDevices.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message || 'Failed to fetch devices.'
      })

    builder
      .addCase(revokeDevice.rejected, (state, action) => {
        state.error = action.payload?.message || 'Failed to revoke device.'
      })

    builder
      .addCase(removeDevice.rejected, (state, action) => {
        state.error = action.payload?.message || 'Failed to remove device.'
      })
  },
})

export const { clearDeviceError } = deviceSlice.actions
export default deviceSlice.reducer
