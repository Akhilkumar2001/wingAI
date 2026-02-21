// ─── Plan Limits (Frontend Mirror) ──────────────────────────────────────────
// Mirrors backend/constants/planLimits.js — used for UI warnings only.
// Backend is the enforcer.

export const PLAN_LIMITS = {
  starter: {
    maxDevices: 1,
    maxConcurrentSessions: 1,
    maxInterviewSessionsPerMonth: 5,
    maxSessionDurationMinutes: 45,
    model: 'gpt-4o-mini',
    features: ['basic_answers'],
  },
  pro: {
    maxDevices: 2,
    maxConcurrentSessions: 3,
    maxInterviewSessionsPerMonth: -1,
    maxSessionDurationMinutes: 180,
    model: 'gpt-4o',
    features: ['basic_answers', 'clipboard_answers', 'priority_model', 'code_highlight'],
  },
  team: {
    maxDevices: 10,
    maxConcurrentSessions: 10,
    maxInterviewSessionsPerMonth: -1,
    maxSessionDurationMinutes: 480,
    model: 'gpt-4o',
    features: ['basic_answers', 'clipboard_answers', 'priority_model', 'code_highlight', 'team_dashboard'],
  },
}

export const AUTH_ERRORS = {
  DEVICE_LIMIT_EXCEEDED: 'DEVICE_LIMIT_EXCEEDED',
  SESSION_LIMIT_EXCEEDED: 'SESSION_LIMIT_EXCEEDED',
  MONTHLY_LIMIT_EXCEEDED: 'MONTHLY_LIMIT_EXCEEDED',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  ACCOUNT_DEACTIVATED: 'ACCOUNT_DEACTIVATED',
  EMAIL_EXISTS: 'EMAIL_EXISTS',
}
