import axios from 'axios'
import { API } from '../constants/api'

// ─── Axios Instance ─────────────────────────────────────────────────────────

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

// ─── Request Interceptor: Attach Token + Machine ID ─────────────────────────

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('wingai_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  const machineId = localStorage.getItem('wingai_machine_id')
  if (machineId) {
    config.headers['x-machine-id'] = machineId
  }

  return config
})

// ─── Response Interceptor: Auto-Refresh on 401 ─────────────────────────────

let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => (error ? prom.reject(error) : prom.resolve(token)))
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // Skip refresh for login/register/refresh endpoints
    const skipRefreshPaths = ['/auth/login', '/auth/register', '/auth/refresh']
    const isSkipPath = skipRefreshPaths.some((p) => originalRequest.url?.includes(p))

    if (error.response?.status === 401 && !originalRequest._retry && !isSkipPath) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return api(originalRequest)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        const { data } = await axios.post(API.AUTH.REFRESH, {}, { withCredentials: true })
        const newToken = data.accessToken
        localStorage.setItem('wingai_token', newToken)
        api.defaults.headers.common.Authorization = `Bearer ${newToken}`
        processQueue(null, newToken)
        return api(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError, null)
        localStorage.removeItem('wingai_token')
        // Don't redirect here — let the slice handle it
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export default api
