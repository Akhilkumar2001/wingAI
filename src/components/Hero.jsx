import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Link as ScrollLink } from 'react-scroll'
import { motion } from 'framer-motion'
import { ROUTES } from '../constants/routes'

const TYPING_WORDS = ['DSA Problems', 'System Design', 'Behavioral Questions', 'Coding Challenges', 'Technical Rounds']

function TypingText() {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = TYPING_WORDS[wordIndex]
    let timeout

    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setWordIndex((i) => (i + 1) % TYPING_WORDS.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, wordIndex])

  return (
    <span className="gradient-text">
      {displayed}
      <span className="typing-cursor text-purple-400">|</span>
    </span>
  )
}

// Fake AI response card
function AIResponseCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
      className="relative w-full max-w-md mx-auto"
    >
      {/* Glow behind card */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 blur-2xl scale-110" />

      <div className="relative glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
        {/* Header bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-4">
            <div className="h-5 bg-white/5 rounded-md flex items-center px-2">
              <span className="text-xs text-slate-500">WingAI — Your Interview Wingman</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-400 font-medium">Listening</span>
          </div>
        </div>

        {/* Transcript section */}
        <div className="px-4 py-3 border-b border-white/5">
          <p className="text-xs text-slate-500 mb-1.5 font-medium uppercase tracking-wider">Interviewer</p>
          <p className="text-sm text-slate-300 leading-relaxed">
            "Can you explain the time complexity of a merge sort algorithm and when you'd use it over quicksort?"
          </p>
        </div>

        {/* AI answer */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-purple-400">AI Answer</span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-3 h-3 border border-purple-400 border-t-transparent rounded-full"
            />
          </div>
          <TypedAnswer />
        </div>

        {/* Keyboard shortcut hint */}
        <div className="px-4 py-2 bg-white/[0.01] border-t border-white/5 flex items-center justify-between">
          <span className="text-xs text-slate-600">Stealth mode active</span>
          <kbd className="text-xs text-slate-600 bg-white/5 px-1.5 py-0.5 rounded">⌘⇧H to hide</kbd>
        </div>
      </div>
    </motion.div>
  )
}

const ANSWER_TEXT = `Merge sort has O(n log n) time complexity in all cases — best, average, and worst.

Unlike quicksort (O(n²) worst case), merge sort is stable and guarantees O(n log n) always.

Use merge sort when:
• Stability matters (preserving equal element order)
• Sorting linked lists (no random access needed)
• External sorting (large datasets on disk)

Use quicksort when memory is constrained, as merge sort needs O(n) extra space.`

function TypedAnswer() {
  const [text, setText] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < ANSWER_TEXT.length) {
        setText(ANSWER_TEXT.slice(0, i + 1))
        i++
      } else {
        setDone(true)
        clearInterval(interval)
      }
    }, 18)
    return () => clearInterval(interval)
  }, [])

  return (
    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line font-mono text-xs">
      {text}
      {!done && <span className="typing-cursor text-purple-400">▌</span>}
    </p>
  )
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section className="hero-gradient relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Now live — Your AI Interview Wingman
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-4">
              Ace Every Interview
              <br />
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-400">
                Solve{' '}
                <TypingText />
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p variants={itemVariants} className="text-lg text-slate-400 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
              WingAI listens to your interview in real-time, understands the question, and generates perfect answers — all while staying completely invisible to your interviewer.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                to={ROUTES.REGISTER}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-white rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 transition-all duration-200 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105"
              >
                Get WingAI Free
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <ScrollLink
                to="how-it-works"
                smooth={true}
                offset={-80}
                duration={600}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium text-slate-300 rounded-xl border border-white/10 hover:bg-white/5 hover:text-white transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                  <path d="M10 8l6 4-6 4V8z" fill="currentColor" />
                </svg>
                See it in action
              </ScrollLink>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={itemVariants} className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {['bg-purple-500', 'bg-blue-500', 'bg-green-500', 'bg-pink-500', 'bg-yellow-500'].map((color, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${color} border-2 border-brand-dark flex items-center justify-center text-white text-xs font-bold`}>
                    {['A', 'J', 'M', 'S', 'R'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-3.5 h-3.5 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  <span className="text-white font-semibold">2,400+</span> offers landed
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — App mockup */}
          <div className="hidden lg:flex justify-center items-center">
            <AIResponseCard />
          </div>
        </div>

        {/* Logos strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-xs text-slate-600 uppercase tracking-widest font-medium mb-6">
            Users have landed offers at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 opacity-30">
            {['Google', 'Meta', 'Amazon', 'Apple', 'Microsoft', 'Netflix', 'Stripe', 'OpenAI'].map((company) => (
              <span key={company} className="text-slate-300 font-bold text-lg tracking-tight">{company}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
