import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { usageService } from '../../services/authService'

// ─── Thunks ─────────────────────────────────────────────────────────────────

export const fetchUsageStats = createAsyncThunk(
  'usage/fetchStats',
  async (_, thunkAPI) => {
    try {
      const { data } = await usageService.getStats()
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || { message: 'Failed to fetch usage.' })
    }
  }
)

export const trackUsageEvent = createAsyncThunk(
  'usage/trackEvent',
  async ({ event, data: eventData }, thunkAPI) => {
    try {
      const { data } = await usageService.track(event, eventData)
      return data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || { message: 'Failed to track usage.' })
    }
  }
)

// ─── Slice ──────────────────────────────────────────────────────────────────

const usageSlice = createSlice({
  name: 'usage',
  initialState: {
    stats: null,    // { usage, limits, current, plan }
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsageStats.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUsageStats.fulfilled, (state, action) => {
        state.loading = false
        state.stats = action.payload
      })
      .addCase(fetchUsageStats.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message
      })

    builder
      .addCase(trackUsageEvent.fulfilled, (state, action) => {
        // Update local usage after tracking
        if (state.stats) {
          state.stats.usage = action.payload.usage
        }
      })
  },
})

export default usageSlice.reducer
