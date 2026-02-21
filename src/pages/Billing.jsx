import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast, { Toaster } from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'
import { usePayment } from '../hooks/usePayment'
import { ROUTES } from '../constants/routes'

const STATUS_STYLES = {
  active:    'text-green-400 bg-green-500/10 border-green-500/20',
  cancelled: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  expired:   'text-red-400 bg-red-500/10 border-red-500/20',
  none:      'text-slate-400 bg-slate-500/10 border-slate-500/20',
}

export default function Billing() {
  const { user } = useAuth()
  const {
    subscription, subscriptionLoading, loading, error, successMessage,
    startPayment, loadSubscription, cancel, resetError, resetSuccess,
  } = usePayment()

  useEffect(() => {
    loadSubscription()
  }, []) // eslint-disable-line

  useEffect(() => {
    if (error) { toast.error(error); resetError() }
  }, [error]) // eslint-disable-line

  useEffect(() => {
    if (successMessage) { toast.success(successMessage); resetSuccess() }
  }, [successMessage]) // eslint-disable-line

  const handleUpgrade = (billingCycle) => {
    startPayment({ plan: 'pro', billingCycle })
  }

  const handleCancel = () => {
    if (!window.confirm('Cancel your subscription? You retain access until the billing period ends.')) return
    cancel()
  }

  const formatDate = (d) =>
    d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—'

  const formatAmount = (paise) => `₹${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`

  return (
    <div className="min-h-screen bg-brand-dark">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1a1a24', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.06)', fontSize: '14px' },
        }}
      />

      {/* Header */}
      <header className="border-b border-white/5 bg-brand-dark/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to={ROUTES.DASHBOARD}
              className="text-sm text-slate-500 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Dashboard
            </Link>
            <span className="text-white/10">/</span>
            <span className="text-sm text-white font-medium">Billing</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white mb-8">Billing & Subscription</h1>

          {/* Current Plan Card */}
          <div className="glass rounded-2xl border border-white/6 p-6 mb-6">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Current Plan</h2>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-2xl font-black text-white capitalize mb-1">{user?.plan} Plan</p>
                {subscription?.status && (
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${
                      STATUS_STYLES[subscription.status] || STATUS_STYLES.none
                    }`}
                  >
                    {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
                    {subscription.billingCycle && ` · ${subscription.billingCycle}`}
                  </span>
                )}
                {subscription?.currentPeriodEnd && subscription?.status === 'active' && (
                  <p className="text-xs text-slate-500 mt-2">Renews on {formatDate(subscription.currentPeriodEnd)}</p>
                )}
                {subscription?.currentPeriodEnd && subscription?.status === 'cancelled' && (
                  <p className="text-xs text-yellow-400/80 mt-2">Access until {formatDate(subscription.currentPeriodEnd)}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                {user?.plan === 'starter' && (
                  <>
                    <button
                      onClick={() => handleUpgrade('monthly')}
                      disabled={loading}
                      className="px-5 py-2.5 text-sm font-bold text-white rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 transition-all shadow-lg shadow-purple-500/20 disabled:opacity-50"
                    >
                      {loading ? 'Processing...' : 'Upgrade to Pro (Monthly)'}
                    </button>
                    <button
                      onClick={() => handleUpgrade('yearly')}
                      disabled={loading}
                      className="px-5 py-2.5 text-sm font-semibold text-purple-400 rounded-xl border border-purple-500/30 hover:bg-purple-500/10 transition-all disabled:opacity-50"
                    >
                      {loading ? 'Processing...' : 'Upgrade to Pro Yearly — Save 35%'}
                    </button>
                  </>
                )}
                {subscription?.status === 'active' && user?.plan !== 'starter' && (
                  <button
                    onClick={handleCancel}
                    className="px-5 py-2.5 text-sm font-semibold text-red-400 rounded-xl border border-red-500/20 hover:bg-red-500/10 transition-all"
                  >
                    Cancel Subscription
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Payment History */}
          <div className="glass rounded-2xl border border-white/6 p-6">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Payment History</h2>
            {subscriptionLoading ? (
              <div className="flex justify-center py-8">
                <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : subscription?.payments?.length ? (
              <div className="space-y-2">
                {subscription.payments.map((payment, i) => (
                  <div
                    key={payment.razorpayPaymentId || i}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white capitalize">
                        {payment.plan} — {payment.billingCycle}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{formatDate(payment.paidAt)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{formatAmount(payment.amount)}</p>
                      {payment.razorpayPaymentId && (
                        <p className="text-xs text-slate-600 font-mono mt-0.5">
                          ...{payment.razorpayPaymentId.slice(-8)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600 py-4 text-center">No payments yet.</p>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  )
}
