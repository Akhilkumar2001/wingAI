import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast, { Toaster } from 'react-hot-toast'
import { ROUTES } from '../constants/routes'
import { useAuth } from '../hooks/useAuth'
import { usePayment } from '../hooks/usePayment'

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    desc: 'Try WingAI for free. Perfect for your first interview.',
    badge: null,
    features: [
      '5 interview sessions/month',
      'Real-time transcription',
      'AI answers (GPT-4o-mini)',
      'Clipboard capture',
      'Basic code highlighting',
      'macOS & Windows app',
    ],
    missing: ['GPT-4o full model', 'Unlimited sessions', 'Priority support'],
    cta: 'Get Started Free',
    ctaStyle: 'border border-white/10 text-white hover:bg-white/5',
    popular: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    yearlyPrice: 19,
    desc: 'For serious candidates. Unlimited interviews, full GPT-4o power.',
    badge: 'Most Popular',
    features: [
      'Unlimited interview sessions',
      'Real-time transcription',
      'AI answers (GPT-4o full)',
      'Clipboard capture',
      'Advanced code highlighting',
      'macOS & Windows app',
      'STAR format behavioral answers',
      'System design frameworks',
      'Priority support',
    ],
    missing: [],
    cta: 'Start 7-Day Free Trial',
    ctaStyle: 'bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 text-white shadow-lg shadow-purple-500/30',
    popular: true,
  },
  {
    name: 'Team',
    monthlyPrice: 79,
    yearlyPrice: 59,
    desc: 'For bootcamps and career coaches. Manage multiple candidates.',
    badge: null,
    features: [
      'Everything in Pro',
      'Up to 10 team members',
      'Team analytics dashboard',
      'Interview performance reports',
      'Custom AI system prompts',
      'Dedicated account manager',
      'SSO / SAML support',
    ],
    missing: [],
    cta: 'Contact Sales',
    ctaStyle: 'border border-white/10 text-white hover:bg-white/5',
    popular: false,
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { startPayment, loading: paymentLoading, error, successMessage, resetError, resetSuccess } = usePayment()

  useEffect(() => {
    if (error) { toast.error(error); resetError() }
  }, [error]) // eslint-disable-line

  useEffect(() => {
    if (successMessage) { toast.success(successMessage); resetSuccess() }
  }, [successMessage]) // eslint-disable-line

  const handlePlanClick = (plan) => {
    if (plan.name === 'Starter') {
      navigate(ROUTES.REGISTER)
      return
    }
    if (plan.name === 'Team') {
      window.location.href = 'mailto:hello@wingai.app?subject=WingAI Team Plan'
      return
    }
    if (!isAuthenticated) {
      navigate(ROUTES.REGISTER)
      return
    }
    startPayment({ plan: plan.name.toLowerCase(), billingCycle: yearly ? 'yearly' : 'monthly' })
  }

  return (
    <section id="pricing" className="py-28 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-300 text-sm font-medium mb-4"
          >
            Simple pricing
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight"
          >
            Invest in your{' '}
            <span className="gradient-text">next offer</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-lg max-w-md mx-auto mb-8"
          >
            One month of Pro pays for itself with a single salary bump.
          </motion.p>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="inline-flex items-center gap-3"
          >
            <span className={`text-sm font-medium ${!yearly ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${yearly ? 'bg-purple-600' : 'bg-white/10'}`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${yearly ? 'left-7' : 'left-1'}`} />
            </button>
            <span className={`text-sm font-medium ${yearly ? 'text-white' : 'text-slate-500'}`}>
              Yearly
              <span className="ml-1.5 text-xs font-bold text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded-full">Save 35%</span>
            </span>
          </motion.div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative glass rounded-2xl p-7 border transition-all duration-300 ${
                plan.popular
                  ? 'border-purple-500/50 shadow-2xl shadow-purple-500/20 scale-[1.02]'
                  : 'border-white/8 hover:border-white/15'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white text-xs font-bold shadow-lg shadow-purple-500/30">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{plan.desc}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-5xl font-black text-white">
                    ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  {plan.monthlyPrice > 0 && (
                    <span className="text-slate-400 mb-2 text-sm">/mo</span>
                  )}
                </div>
                {yearly && plan.monthlyPrice > 0 && (
                  <p className="text-xs text-slate-500 mt-1">
                    Billed ${plan.yearlyPrice * 12}/year · <span className="text-green-400">Save ${(plan.monthlyPrice - plan.yearlyPrice) * 12}/year</span>
                  </p>
                )}
              </div>

              <button
                onClick={() => handlePlanClick(plan)}
                disabled={paymentLoading && plan.name === 'Pro'}
                className={`block text-center w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 mb-6 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 ${plan.ctaStyle}`}
              >
                {paymentLoading && plan.name === 'Pro' ? 'Processing...' : plan.cta}
              </button>

              <div className="space-y-3">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start gap-2.5">
                    <svg className="w-4 h-4 text-green-400 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm text-slate-300">{f}</span>
                  </div>
                ))}
                {plan.missing.map((f) => (
                  <div key={f} className="flex items-start gap-2.5 opacity-30">
                    <svg className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none">
                      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span className="text-sm text-slate-500">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-sm text-slate-600 mt-8"
        >
          No credit card required for free plan · Cancel anytime · 7-day money-back guarantee
        </motion.p>
      </div>
      <Toaster position="bottom-center" toastOptions={{ style: { background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.06)', fontSize: '14px' } }} />
    </section>
  )
}
