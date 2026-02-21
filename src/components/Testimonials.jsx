import React from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'SWE @ Google',
    avatar: 'AM',
    color: 'bg-blue-600',
    stars: 5,
    text: "I was nervous about the DSA round at Google. WingAI caught the question in real-time and gave me a perfect BFS solution with time complexity. Got the offer within a week.",
  },
  {
    name: 'Priya Sharma',
    role: 'Backend Engineer @ Meta',
    avatar: 'PS',
    color: 'bg-purple-600',
    stars: 5,
    text: "The clipboard detection is genius. My interviewer pasted a LeetCode hard and WingAI had the optimal solution before I even finished reading the problem.",
  },
  {
    name: 'Rahul Gupta',
    role: 'Senior SWE @ Amazon',
    avatar: 'RG',
    color: 'bg-orange-600',
    stars: 5,
    text: "Used it for my system design round. The AI suggested a distributed caching layer that the interviewer said was 'exactly what they were looking for'. L5 offer.",
  },
  {
    name: 'Sarah Kim',
    role: 'Full Stack Dev @ Stripe',
    avatar: 'SK',
    color: 'bg-green-600',
    stars: 5,
    text: "The behavioral question answers in STAR format are incredible. I went from freezing on 'Tell me about a time...' to getting positive feedback every round.",
  },
  {
    name: 'Vikram Nair',
    role: 'ML Engineer @ OpenAI',
    avatar: 'VN',
    color: 'bg-pink-600',
    stars: 5,
    text: "Stealth mode actually works. I used it on 6 Zoom calls and not a single interviewer noticed. The overlay is completely transparent to screen sharing.",
  },
  {
    name: 'Aisha Patel',
    role: 'SWE II @ Microsoft',
    avatar: 'AP',
    color: 'bg-cyan-600',
    stars: 5,
    text: "Non-native English speaker here. Having real-time answers to read from gave me the confidence to articulate complex ideas clearly. Life-changing for technical interviews.",
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-sm font-medium mb-4"
          >
            Real results
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight"
          >
            2,400+ offers landed
            <br />
            <span className="gradient-text">at top companies</span>
          </motion.h2>
        </div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-6 border border-white/6 hover:border-white/12 transition-all duration-300"
            >
              {/* Stars */}
              <div className="mb-3">
                <StarRating count={t.stars} />
              </div>

              {/* Text */}
              <p className="text-sm text-slate-300 leading-relaxed mb-5">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '2,400+', label: 'Offers landed' },
            { value: '94%', label: 'Pass rate improvement' },
            { value: '< 200ms', label: 'Answer latency' },
            { value: '4.9/5', label: 'Average rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center glass rounded-2xl p-5 border border-white/6">
              <div className="text-3xl font-black gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
