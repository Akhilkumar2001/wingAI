// ─── API Endpoints ──────────────────────────────────────────────────────────
// Single source of truth — never hardcode URLs in components.

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const API = {
  AUTH: {
    REGISTER:        `${BASE}/auth/register`,
    LOGIN:           `${BASE}/auth/login`,
    LOGOUT:          `${BASE}/auth/logout`,
    REFRESH:         `${BASE}/auth/refresh`,
    ME:              `${BASE}/auth/me`,
    UPDATE_PASSWORD: `${BASE}/auth/update-password`,
  },
  DEVICES: {
    LIST:            `${BASE}/devices`,
    REVOKE_SESSIONS: (machineId) => `${BASE}/devices/${machineId}/sessions`,
    REMOVE:          (machineId) => `${BASE}/devices/${machineId}`,
  },
  SESSIONS: {
    HEARTBEAT:       `${BASE}/sessions/heartbeat`,
    ACTIVE:          `${BASE}/sessions/active`,
  },
  USAGE: {
    TRACK:           `${BASE}/usage/track`,
    STATS:           `${BASE}/usage/stats`,
  },
  PAYMENTS: {
    CREATE_ORDER:    `${BASE}/payments/create-order`,
    VERIFY:          `${BASE}/payments/verify`,
    SUBSCRIPTION:    `${BASE}/payments/subscription`,
    CANCEL:          `${BASE}/payments/cancel`,
  },
}
