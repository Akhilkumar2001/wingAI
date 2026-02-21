import React from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

export default function TermsOfService() {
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
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-slate-500 mb-12">Last updated: February 21, 2026</p>

        <div className="space-y-10 text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using WingAI ("the Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not access or use the Service. These Terms constitute a legally binding agreement between you and WingAI.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Description of Service</h2>
            <p>
              WingAI is an AI-powered interview copilot platform that assists users in preparing for technical and behavioral interviews. The Service provides real-time AI assistance, interview practice sessions, feedback, and related tools designed to help users improve their interview performance.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Eligibility</h2>
            <p className="mb-3">To use WingAI, you must:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Be at least 18 years of age or the age of majority in your jurisdiction</li>
              <li>Have the legal capacity to enter into a binding agreement</li>
              <li>Not be prohibited from using the Service under applicable laws</li>
              <li>Provide accurate and complete registration information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Account Registration</h2>
            <p className="mb-3">When you create an account with WingAI, you agree to:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Provide accurate, current, and complete information during registration</li>
              <li>Maintain and update your information to keep it accurate and complete</li>
              <li>Maintain the security and confidentiality of your login credentials</li>
              <li>Accept responsibility for all activities that occur under your account</li>
              <li>Notify us immediately of any unauthorized use of your account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">5. Subscription Plans & Payments</h2>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li><strong className="text-slate-200">Free Plan:</strong> WingAI offers a free tier with limited features. No payment is required for the free plan</li>
              <li><strong className="text-slate-200">Paid Plans:</strong> Premium features are available through paid subscription plans (Pro, Enterprise, etc.). Pricing details are available on our website</li>
              <li><strong className="text-slate-200">Billing:</strong> Subscription fees are billed in advance on a recurring basis (monthly or annually) depending on the plan selected</li>
              <li><strong className="text-slate-200">Auto-Renewal:</strong> Paid subscriptions automatically renew unless cancelled before the renewal date</li>
              <li><strong className="text-slate-200">Price Changes:</strong> We reserve the right to modify pricing with at least 30 days' prior notice. Changes will apply at the next billing cycle</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">6. Acceptable Use</h2>
            <p className="mb-3">You agree not to use the Service to:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Violate any applicable local, state, national, or international law or regulation</li>
              <li>Impersonate any person or entity, or falsely state or misrepresent your affiliation</li>
              <li>Use the Service during actual job interviews in a manner that violates the interviewing company's policies or misrepresents your abilities</li>
              <li>Attempt to gain unauthorized access to the Service, other accounts, or computer systems</li>
              <li>Interfere with or disrupt the Service or servers or networks connected to the Service</li>
              <li>Use automated scripts, bots, or scrapers to access or collect data from the Service</li>
              <li>Reverse engineer, decompile, or disassemble any aspect of the Service</li>
              <li>Share, resell, or redistribute your account access or subscription benefits</li>
              <li>Upload or transmit viruses, malware, or other malicious code</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">7. Intellectual Property</h2>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li><strong className="text-slate-200">Our Content:</strong> The Service, including its design, features, AI models, algorithms, software, text, graphics, and logos, is owned by WingAI and protected by intellectual property laws. You may not copy, modify, or distribute any part of the Service without our prior written consent</li>
              <li><strong className="text-slate-200">Your Content:</strong> You retain ownership of any content you submit through the Service (e.g., practice responses, profile data). By using the Service, you grant us a limited, non-exclusive license to process your content solely to provide and improve the Service</li>
              <li><strong className="text-slate-200">Feedback:</strong> Any suggestions, ideas, or feedback you provide about the Service may be used by us without obligation to you</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">8. AI-Generated Content Disclaimer</h2>
            <p>
              WingAI uses artificial intelligence to provide interview assistance and feedback. While we strive for accuracy, AI-generated content may not always be perfect, complete, or suitable for every situation. The Service is intended as a preparation and practice tool, not as a guarantee of interview success. You acknowledge that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-400 mt-3">
              <li>AI responses are generated algorithmically and may contain inaccuracies</li>
              <li>The Service does not guarantee employment or interview outcomes</li>
              <li>You are solely responsible for how you use the information and suggestions provided</li>
              <li>The Service should not be used as a substitute for professional career advice</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">9. Device Limitations</h2>
            <p>
              Depending on your subscription plan, you may be limited to a certain number of devices that can access the Service simultaneously. If you exceed your device limit, you may be required to deauthorize a device before accessing the Service on a new one. Details of device limits are specified in your subscription plan.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">10. Termination</h2>
            <p className="mb-3">We may suspend or terminate your access to the Service at any time, with or without cause, including but not limited to:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>Violation of these Terms or any applicable policies</li>
              <li>Fraudulent, abusive, or illegal activity</li>
              <li>Non-payment of subscription fees</li>
              <li>Extended period of inactivity</li>
            </ul>
            <p className="mt-3">
              You may terminate your account at any time by contacting us or through your account settings. Upon termination, your right to use the Service will immediately cease, and we may delete your account data in accordance with our Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">11. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, WingAI and its founders, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or goodwill, arising out of or in connection with your use of the Service. Our total liability for any claims related to the Service shall not exceed the amount you paid us in the 12 months preceding the claim.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">12. Disclaimer of Warranties</h2>
            <p>
              The Service is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, whether express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Service will be uninterrupted, error-free, or free of harmful components.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">13. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless WingAI, its founders, officers, employees, and agents from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising out of or in any way connected with your access to or use of the Service, your violation of these Terms, or your violation of any third-party rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">14. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes arising from these Terms or the Service shall be subject to the exclusive jurisdiction of the courts in India.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">15. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on this page and updating the "Last updated" date. Your continued use of the Service after changes are posted constitutes your acceptance of the revised Terms. If you do not agree to the new Terms, you must stop using the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">16. Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">17. Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at:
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
            <Link to={ROUTES.REFUND_POLICY} className="text-xs text-slate-600 hover:text-slate-300 transition-colors">Refund Policy</Link>
            <Link to={ROUTES.CONTACT} className="text-xs text-slate-600 hover:text-slate-300 transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
