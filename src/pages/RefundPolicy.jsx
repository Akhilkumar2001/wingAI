import React from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

export default function RefundPolicy() {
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
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Refund Policy</h1>
        <p className="text-slate-500 mb-12">Last updated: February 21, 2026</p>

        <div className="space-y-10 text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Overview</h2>
            <p>
              At WingAI, we strive to provide you with the best AI-powered interview preparation experience. We understand that sometimes things may not work out as expected. This Refund Policy outlines the terms and conditions under which refunds may be issued.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Free Plan</h2>
            <p>
              Our free plan does not require any payment. Since no charges are made, no refunds are applicable for the free tier of our service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Paid Subscriptions</h2>
            <p className="mb-3">For paid subscription plans (Pro, Enterprise, or any other premium plans):</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li><strong className="text-slate-200">7-Day Refund Window:</strong> You may request a full refund within 7 days of your initial purchase if you are not satisfied with the service</li>
              <li><strong className="text-slate-200">No Partial Refunds:</strong> After the 7-day window, we do not offer partial refunds for the remaining subscription period</li>
              <li><strong className="text-slate-200">Renewal Charges:</strong> If your subscription auto-renews and you did not intend to renew, contact us within 48 hours of the renewal charge for a full refund of the renewal amount</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Eligibility for Refund</h2>
            <p className="mb-3">Refunds are eligible under the following conditions:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>The refund request is made within the 7-day window from the date of purchase</li>
              <li>The service was significantly different from what was described</li>
              <li>Technical issues prevented you from accessing the service, and our support team was unable to resolve them</li>
              <li>Duplicate or accidental charges were made</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Non-Refundable Scenarios</h2>
            <p className="mb-3">Refunds will not be issued in the following cases:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Request made after the 7-day refund window</li>
              <li>User has extensively used the platform (completed more than 10 interview sessions)</li>
              <li>Violation of our Terms of Service leading to account termination</li>
              <li>Change of mind after the refund window has passed</li>
              <li>Inability to use the service due to factors outside our control (e.g., incompatible hardware, internet issues)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. How to Request a Refund</h2>
            <p className="mb-3">To request a refund, follow these steps:</p>
            <ol className="list-decimal list-inside space-y-2 text-slate-400">
              <li>Send an email to <a href="mailto:thakuraksingh1@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">thakuraksingh1@gmail.com</a> with the subject line "Refund Request"</li>
              <li>Include your registered email address and order/transaction ID</li>
              <li>Provide a brief reason for the refund request</li>
              <li>Our team will review your request and respond within 3-5 business days</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">7. Refund Processing</h2>
            <p>
              Once your refund is approved, it will be processed within 5-10 business days. The refund will be credited to the original payment method used during the purchase. Please note that your bank or payment provider may take additional time to reflect the refund in your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">8. Cancellation of Subscription</h2>
            <p>
              You may cancel your subscription at any time from your account dashboard. Upon cancellation, you will continue to have access to the paid features until the end of your current billing cycle. No further charges will be made after cancellation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">9. Changes to This Policy</h2>
            <p>
              We reserve the right to modify this Refund Policy at any time. Any changes will be posted on this page with an updated "Last updated" date. Continued use of WingAI after changes constitutes acceptance of the revised policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">10. Contact Us</h2>
            <p>
              If you have any questions about our Refund Policy or need assistance with a refund request, please reach out to us:
            </p>
            <div className="mt-3 p-4 rounded-lg bg-white/5 border border-white/10">
              <p className="text-white font-medium">WingAI</p>
              <p className="text-slate-400">Email: <a href="mailto:thakuraksingh1@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">thakuraksingh1@gmail.com</a></p>
              <p className="text-slate-400">Phone: <a href="tel:+917560029425" className="text-purple-400 hover:text-purple-300 transition-colors">+91 7560029425</a></p>
            </div>
          </section>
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
            <Link to={ROUTES.CONTACT} className="text-xs text-slate-600 hover:text-slate-300 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
