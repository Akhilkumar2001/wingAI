import React from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

export default function Contact() {
  return (
    <div className="min-h-screen bg-brand-dark text-slate-200">
      {/* Header */}
      <header className="border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <Link to={ROUTES.HOME} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Wing<span className="gradient-text">AI</span>
            </span>
          </Link>
          <Link to={ROUTES.HOME} className="text-sm text-slate-400 hover:text-white transition-colors">
            &larr; Back to Home
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Contact Us</h1>
        <p className="text-slate-500 mb-12">We'd love to hear from you. Reach out to us anytime.</p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Email */}
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-lg font-semibold text-white">Email</h2>
              </div>
              <p className="text-slate-400 text-sm mb-2">Send us an email and we'll get back to you within 24 hours.</p>
              <a href="mailto:thakuraksingh1@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
                thakuraksingh1@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h2 className="text-lg font-semibold text-white">Phone</h2>
              </div>
              <p className="text-slate-400 text-sm mb-2">Call us during business hours for immediate support.</p>
              <a href="tel:+917560029425" className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
                +91 7560029425
              </a>
            </div>

            {/* Response Time */}
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-lg font-semibold text-white">Response Time</h2>
              </div>
              <p className="text-slate-400 text-sm">We typically respond within 24 hours on business days. For urgent issues, please call us directly.</p>
            </div>
          </div>

          {/* FAQ / Quick Help */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                {
                  q: 'How do I reset my password?',
                  a: 'Go to the login page and click "Forgot Password." Enter your registered email, and we\'ll send you a password reset link.',
                },
                {
                  q: 'How can I cancel my subscription?',
                  a: 'You can cancel your subscription from your Dashboard under Billing settings. Your access will continue until the end of the billing cycle.',
                },
                {
                  q: 'How do I request a refund?',
                  a: 'Send an email to thakuraksingh1@gmail.com with the subject "Refund Request" within 7 days of purchase. Include your registered email and transaction ID.',
                },
                {
                  q: 'Is my data secure?',
                  a: 'Yes, we use industry-standard encryption (TLS/SSL) and follow strict data protection practices. Read our Privacy Policy for more details.',
                },
                {
                  q: 'Can I use WingAI on multiple devices?',
                  a: 'Yes! Your subscription allows access across multiple devices. Check your plan details for the exact device limit.',
                },
              ].map((faq, i) => (
                <details
                  key={i}
                  className="group p-4 rounded-lg bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors cursor-pointer"
                >
                  <summary className="text-white font-medium text-sm list-none flex items-center justify-between">
                    {faq.q}
                    <svg className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} WingAI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to={ROUTES.PRIVACY_POLICY} className="text-xs text-slate-600 hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to={ROUTES.REFUND_POLICY} className="text-xs text-slate-600 hover:text-slate-300 transition-colors">Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
