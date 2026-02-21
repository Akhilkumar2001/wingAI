import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { clearDeviceLimitError } from '../../store/slices/authSlice'
import { revokeDevice } from '../../store/slices/deviceSlice'
import { ROUTES } from '../../constants/routes'

const platformIcons = {
  darwin: 'macOS',
  win32: 'Windows',
  linux: 'Linux',
  web: 'Browser',
}

export default function DeviceLimitModal() {
  const dispatch = useDispatch()
  const { deviceLimitError } = useSelector((state) => state.auth)

  if (!deviceLimitError) return null

  const { activeDevices, limit, plan, message } = deviceLimitError

  const handleRevoke = async (machineId) => {
    await dispatch(revokeDevice(machineId))
    dispatch(clearDeviceLimitError())
  }

  const handleClose = () => {
    dispatch(clearDeviceLimitError())
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-md glass rounded-2xl border border-white/10 p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-red-400" viewBox="0 0 24 24" fill="none">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Device Limit Reached</h3>
              <p className="text-xs text-slate-500 capitalize">{plan} plan — {limit} device(s) max</p>
            </div>
          </div>

          <p className="text-sm text-slate-400 mb-5">{message}</p>

          {/* Active devices list */}
          <div className="space-y-2 mb-5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Devices</p>
            {activeDevices?.map((device) => (
              <div
                key={device.machineId}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                      <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{device.label}</p>
                    <p className="text-xs text-slate-500">
                      {platformIcons[device.platform] || device.platform}
                      {device.lastSeen && ` — Last seen ${new Date(device.lastSeen).toLocaleDateString()}`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleRevoke(device.machineId)}
                  className="px-3 py-1.5 text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleClose}
              className="flex-1 py-2.5 text-sm font-medium text-slate-400 rounded-xl border border-white/10 hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <Link
              to={ROUTES.DASHBOARD}
              className="flex-1 py-2.5 text-sm font-semibold text-center text-white rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 transition-all"
            >
              Upgrade Plan
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
