import React from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

export default function PrivacyPolicy() {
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
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-slate-500 mb-12">Last updated: February 21, 2026</p>

        <div className="space-y-10 text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Introduction</h2>
            <p>
              Welcome to WingAI ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI-powered interview copilot platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Information We Collect</h2>
            <p className="mb-3">We collect information that you provide directly to us, including:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Account information (name, email address, password)</li>
              <li>Profile information (job title, company, experience level)</li>
              <li>Payment and billing information (processed securely via third-party payment processors)</li>
              <li>Interview session data (questions, responses, and AI-generated feedback)</li>
              <li>Usage data (features accessed, session duration, device information)</li>
              <li>Communication data (support requests, feedback)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>To provide, maintain, and improve our AI interview copilot services</li>
              <li>To personalize your experience and deliver relevant content</li>
              <li>To process transactions and send related billing information</li>
              <li>To send you technical notices, updates, and support messages</li>
              <li>To respond to your comments, questions, and customer service requests</li>
              <li>To monitor and analyze usage trends to improve our platform</li>
              <li>To detect, prevent, and address technical issues and security threats</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Data Sharing & Disclosure</h2>
            <p className="mb-3">We do not sell your personal information. We may share your data only in the following circumstances:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li><strong className="text-slate-200">Service Providers:</strong> With third-party vendors who assist us in operating our platform (e.g., cloud hosting, payment processing, analytics)</li>
              <li><strong className="text-slate-200">Legal Requirements:</strong> When required by law, regulation, or legal process</li>
              <li><strong className="text-slate-200">Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong className="text-slate-200">With Your Consent:</strong> When you explicitly authorize us to share your information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your personal information, including encryption in transit (TLS/SSL) and at rest, secure access controls, and regular security audits. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Data Retention</h2>
            <p>
              We retain your personal information for as long as your account is active or as needed to provide you services. You may request deletion of your account and associated data at any time by contacting us. We will delete or anonymize your information within 30 days of such a request, unless we are legally required to retain it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">7. Your Rights</h2>
            <p className="mb-3">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate or incomplete data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to or restrict processing of your data</li>
              <li>Data portability — receive your data in a structured format</li>
              <li>Withdraw consent at any time where we rely on consent for processing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">8. Cookies & Tracking</h2>
            <p>
              We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and deliver personalized content. You can control cookie preferences through your browser settings. Essential cookies required for the platform to function cannot be disabled.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">9. Third-Party Links</h2>
            <p>
              Our platform may contain links to third-party websites or services. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party services you access.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. Your continued use of WingAI after changes are posted constitutes your acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">11. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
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
            <Link to={ROUTES.REFUND_POLICY} className="text-xs text-slate-600 hover:text-slate-300 transition-colors">Refund Policy</Link>
            <Link to={ROUTES.CONTACT} className="text-xs text-slate-600 hover:text-slate-300 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
