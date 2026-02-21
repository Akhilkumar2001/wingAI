import api from './api'

// ─── Auth API Calls ─────────────────────────────────────────────────────────
// All API calls go through the axios instance (auto-attaches token + machine ID).

export const authService = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
  updatePassword: (payload) => api.put('/auth/update-password', payload),
}

export const deviceService = {
  getDevices: () => api.get('/devices'),
  revokeSessions: (machineId) => api.delete(`/devices/${machineId}/sessions`),
  removeDevice: (machineId) => api.delete(`/devices/${machineId}`),
}

export const sessionService = {
  heartbeat: () => api.post('/sessions/heartbeat'),
  getActive: () => api.get('/sessions/active'),
}

export const usageService = {
  track: (event, data = {}) => api.post('/usage/track', { event, data }),
  getStats: () => api.get('/usage/stats'),
}
