import React from 'react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    color: 'from-purple-500 to-purple-700',
    glow: 'shadow-purple-500/20',
    title: 'Real-Time Speech Recognition',
    desc: 'Captures both your voice and the interviewer\'s audio simultaneously. Azure Speech SDK delivers <200ms latency transcription, so no question goes unanswered.',
    badge: '< 200ms latency',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M8 12h8M8 8h5M8 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    color: 'from-blue-500 to-blue-700',
    glow: 'shadow-blue-500/20',
    title: 'AI-Powered Instant Answers',
    desc: 'GPT-4o detects questions in real-time and generates structured answers — with code, complexity analysis, and STAR-format responses for behavioral questions.',
    badge: 'GPT-4o powered',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    color: 'from-emerald-500 to-emerald-700',
    glow: 'shadow-emerald-500/20',
    title: 'Completely Invisible Overlay',
    desc: 'Frameless, transparent window that stays on top. Content protection prevents screen-sharing software from capturing it. Toggle hide with a single hotkey.',
    badge: 'Screen-share safe',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    color: 'from-pink-500 to-pink-700',
    glow: 'shadow-pink-500/20',
    title: 'Clipboard Auto-Capture',
    desc: 'When an interviewer shares a LeetCode link or problem statement in chat, WingAI instantly detects it, grabs your voice context, and crafts the perfect solution.',
    badge: 'Detects LeetCode',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <polyline points="16 18 22 12 16 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="8 6 2 12 8 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: 'from-orange-500 to-orange-700',
    glow: 'shadow-orange-500/20',
    title: 'Code with Syntax Highlighting',
    desc: 'All code answers are rendered with language-aware syntax highlighting. Supports Python, JavaScript, Java, C++, Go, and 30+ languages out of the box.',
    badge: '30+ languages',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    color: 'from-cyan-500 to-cyan-700',
    glow: 'shadow-cyan-500/20',
    title: 'Cross-Platform Desktop App',
    desc: 'Built with Electron — one codebase, native experience on macOS and Windows. No browser extension, no risk of being flagged.',
    badge: 'macOS & Windows',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Features() {
  return (
    <section id="features" className="py-28 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-4"
          >
            Everything you need
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight"
          >
            Built for the modern
            <br />
            <span className="gradient-text">technical interview</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            Every feature is designed to give you an unfair advantage — without anyone knowing you have help.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`relative glass rounded-2xl p-6 border border-white/6 cursor-default group transition-all duration-300 hover:border-white/15 hover:shadow-2xl hover:${feat.glow}`}
            >
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feat.color} text-white mb-4 shadow-lg`}>
                {feat.icon}
              </div>

              {/* Badge */}
              <span className="absolute top-5 right-5 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/8">
                {feat.badge}
              </span>

              <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
