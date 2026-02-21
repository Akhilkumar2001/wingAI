import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import toast, { Toaster } from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import { ROUTES } from '../constants/routes'
import { fetchDevices, revokeDevice, removeDevice } from '../store/slices/deviceSlice'
import { fetchUsageStats } from '../store/slices/usageSlice'
import { usePayment } from '../hooks/usePayment'

const platformLabels = { darwin: 'macOS', win32: 'Windows', linux: 'Linux', web: 'Browser' }

function StatCard({ label, value, maxValue, color = 'purple', icon }) {
  const percentage = maxValue > 0 ? Math.min((value / maxValue) * 100, 100) : 0
  const isUnlimited = maxValue === -1

  return (
    <div className="glass rounded-2xl p-5 border border-white/6 hover:border-white/10 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</span>
        <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center">{icon}</div>
      </div>
      <div className="text-3xl font-black text-white mb-1">
        {value}
        {!isUnlimited && <span className="text-base text-slate-600 font-medium"> / {maxValue}</span>}
        {isUnlimited && <span className="text-base text-slate-600 font-medium"> total</span>}
      </div>
      {!isUnlimited && (
        <div className="w-full h-1.5 bg-white/5 rounded-full mt-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              percentage > 80 ? 'bg-red-500' : percentage > 50 ? 'bg-yellow-500' : `bg-${color}-500`
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}
    </div>
  )
}

function DeviceCard({ device, onRevoke, onRemove, isCurrent }) {
  return (
    <div className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
      isCurrent ? 'bg-purple-500/5 border-purple-500/20' : 'bg-white/[0.02] border-white/5 hover:border-white/10'
    }`}>
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            isCurrent ? 'bg-purple-500/15' : 'bg-white/[0.04]'
          }`}>
            <svg className={`w-5 h-5 ${isCurrent ? 'text-purple-400' : 'text-slate-500'}`} viewBox="0 0 24 24" fill="none">
              <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
              <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          {device.hasActiveSession && (
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-brand-dark" />
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-white">{device.label}</p>
            {isCurrent && (
              <span className="text-[10px] font-bold text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded-full border border-purple-500/20 uppercase tracking-wider">
                This device
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
            <span>{platformLabels[device.platform] || device.platform}</span>
            <span className="text-slate-700">-</span>
            <span>{device.hasActiveSession ? 'Active now' : `Last seen ${new Date(device.lastSeen).toLocaleDateString()}`}</span>
          </div>
        </div>
      </div>

      {!isCurrent && (
        <div className="flex items-center gap-2">
          {device.hasActiveSession && (
            <button
              onClick={() => onRevoke(device.machineId)}
              className="px-3 py-1.5 text-xs font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 rounded-lg hover:bg-orange-500/20 transition-colors"
            >
              Sign Out
            </button>
          )}
          <button
            onClick={() => onRemove(device.machineId)}
            className="px-3 py-1.5 text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  )
}

export default function Dashboard() {
  const dispatch = useDispatch()
  const { user, logout } = useAuth()
  const { devices, limits: deviceLimits, loading: devicesLoading } = useSelector((s) => s.devices)
  const { stats, loading: usageLoading } = useSelector((s) => s.usage)

  const { startPayment, loading: paymentLoading } = usePayment()
  const currentMachineId = localStorage.getItem('wingai_machine_id')

  useEffect(() => {
    dispatch(fetchDevices())
    dispatch(fetchUsageStats())
  }, [dispatch])

  const handleRevoke = async (machineId) => {
    const result = await dispatch(revokeDevice(machineId))
    if (result.meta.requestStatus === 'fulfilled') {
      toast.success('Device signed out successfully')
    } else {
      toast.error('Failed to sign out device')
    }
  }

  const handleRemove = async (machineId) => {
    if (!window.confirm('Remove this device? It will need to log in again.')) return
    const result = await dispatch(removeDevice(machineId))
    if (result.meta.requestStatus === 'fulfilled') {
      toast.success('Device removed from your account')
    } else {
      toast.error('Failed to remove device')
    }
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out')
  }

  return (
    <div className="min-h-screen bg-brand-dark">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1a1a24', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.06)', fontSize: '14px' },
          success: { iconTheme: { primary: '#7c3aed', secondary: '#fff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />

      {/* Header */}
      <header className="border-b border-white/5 bg-brand-dark/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={ROUTES.HOME} className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                Wing<span className="gradient-text">AI</span>
              </span>
            </Link>
            <div className="h-5 w-px bg-white/10" />
            <span className="text-sm text-slate-500 font-medium">Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to={ROUTES.HOME}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-white rounded-lg hover:bg-white/5 transition-all"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Home
            </Link>
            <span className="text-sm text-slate-400 hidden sm:block">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-400 border border-white/8 rounded-lg hover:bg-white/5 hover:text-white hover:border-white/15 transition-all"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          {/* Welcome + Plan badge */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-black text-white mb-1">
                Hey, {user?.name?.split(' ')[0]}
              </h1>
              <p className="text-sm text-slate-500">
                <span className="capitalize text-purple-400 font-semibold">{user?.plan}</span> plan
                {' '}&middot;{' '}
                Member since {new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </p>
            </div>
            {user?.plan === 'starter' && (
              <button
                onClick={() => startPayment({ plan: 'pro', billingCycle: 'monthly' })}
                disabled={paymentLoading}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 transition-all shadow-lg shadow-purple-500/20 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
              >
                {paymentLoading ? 'Processing...' : 'Upgrade to Pro'}
                {!paymentLoading && (
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            )}
          </div>

          {/* Usage Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <StatCard
              label="Interviews This Month"
              value={stats?.usage?.interviewSessionsThisMonth || 0}
              maxValue={stats?.limits?.maxInterviewSessionsPerMonth || 5}
              color="purple"
              icon={<svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="none"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" stroke="currentColor" strokeWidth="2" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" strokeWidth="2" /></svg>}
            />
            <StatCard
              label="Active Devices"
              value={deviceLimits?.currentCount || 0}
              maxValue={deviceLimits?.maxDevices || 1}
              color="blue"
              icon={<svg className="w-4 h-4 text-blue-400" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" /><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2" /></svg>}
            />
            <StatCard
              label="Answers Generated"
              value={stats?.usage?.answersGenerated || 0}
              maxValue={-1}
              color="green"
              icon={<svg className="w-4 h-4 text-green-400" viewBox="0 0 24 24" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" /><polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>}
            />
            <StatCard
              label="Listening Time"
              value={`${Math.round(stats?.usage?.totalListeningMinutes || 0)}m`}
              maxValue={-1}
              color="cyan"
              icon={<svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" /><polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>}
            />
          </div>

          {/* Download App Card */}
          <div className="glass rounded-2xl border border-purple-500/20 p-6 mb-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30 shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="7 10 12 15 17 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="12" y1="15" x2="12" y2="3" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-0.5">Download WingAI Desktop</h3>
                  <p className="text-sm text-slate-400">Get the full experience — stealth overlay, real-time transcription, AI answers.</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button className="px-4 py-2 text-sm font-semibold text-white bg-white/[0.06] border border-white/10 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  macOS
                </button>
                <button className="px-4 py-2 text-sm font-semibold text-white bg-white/[0.06] border border-white/10 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>
                  Windows
                </button>
              </div>
            </div>
          </div>

          {/* Devices Section */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">Your Devices</h2>
                <p className="text-xs text-slate-500">
                  {deviceLimits?.currentCount || 0} of {deviceLimits?.maxDevices || 1} device slots used
                </p>
              </div>
            </div>

            {devicesLoading ? (
              <div className="flex items-center justify-center py-10">
                <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : devices.length === 0 ? (
              <div className="glass rounded-2xl border border-white/6 p-10 text-center">
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-slate-600" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                    <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <p className="text-slate-400 text-sm font-medium mb-1">No devices registered yet</p>
                <p className="text-slate-600 text-xs">Download the WingAI desktop app to get started.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {devices.map((device) => (
                  <DeviceCard
                    key={device.machineId}
                    device={device}
                    isCurrent={device.machineId === currentMachineId}
                    onRevoke={handleRevoke}
                    onRemove={handleRemove}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Account Info */}
          <div className="glass rounded-2xl border border-white/6 p-6">
            <h2 className="text-lg font-bold text-white mb-5">Account</h2>
            <div className="grid sm:grid-cols-2 gap-5 text-sm">
              <div>
                <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Name</p>
                <p className="text-slate-300 font-medium">{user?.name}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Email</p>
                <p className="text-slate-300 font-medium">{user?.email}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Plan</p>
                <div className="flex items-center gap-2">
                  <span className="text-slate-300 capitalize font-medium">{user?.plan}</span>
                  <Link to={ROUTES.BILLING} className="text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors">
                    Billing
                  </Link>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Total Interviews</p>
                <p className="text-slate-300 font-medium">{stats?.usage?.interviewSessionsTotal || 0}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
            <p className="text-xs text-slate-700">WingAI by Akhil & Aman</p>
            <Link to={ROUTES.HOME} className="text-xs text-slate-600 hover:text-slate-400 transition-colors">
              Back to home
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
