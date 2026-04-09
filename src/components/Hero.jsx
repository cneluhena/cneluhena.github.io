import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Download, ArrowDown, Mail, User } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

const ROLES = [
  'Full Stack Developer',
  'ML Enthusiast',
  'Data Science Student',
  'React Developer',
  'Problem Solver',
]

function useTypewriter(words, { typeSpeed = 80, deleteSpeed = 40, pauseMs = 1800 } = {}) {
  const [display, setDisplay] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = words[wordIndex]

    if (typing) {
      if (display.length < current.length) {
        const t = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), typeSpeed)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), pauseMs)
        return () => clearTimeout(t)
      }
    } else {
      if (display.length > 0) {
        const t = setTimeout(() => setDisplay(display.slice(0, -1)), deleteSpeed)
        return () => clearTimeout(t)
      } else {
        setWordIndex((i) => (i + 1) % words.length)
        setTyping(true)
      }
    }
  }, [display, typing, wordIndex, words, typeSpeed, deleteSpeed, pauseMs])

  return display
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.25, 0.4, 0.25, 1] },
  }),
}

function ProfileImage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="flex justify-center lg:justify-end"
    >
      <div className="relative">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden border border-gray-200 shadow-xl shadow-black/10">
          <img
            src="/images/profile.jpeg"
            alt="Chamod Neluhena"
            className="w-full h-full object-cover object-top"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          <div style={{ display: 'none' }}
            className="absolute inset-0 bg-gray-100 items-center justify-center flex-col gap-2">
            <User size={56} className="text-gray-300" />
            <span className="text-gray-400 text-xs font-medium">Add profile.jpeg</span>
            <span className="text-gray-300 text-xs">public/images/</span>
          </div>
        </div>
        
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 py-24 bg-white">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #ddd 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 border border-gray-200 mb-8 text-sm text-gray-500"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for opportunities
            </motion.div>

            <motion.h1
              variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="text-5xl sm:text-6xl font-bold tracking-tight mb-5 text-gray-900"
            >
              Hi, I&apos;m{' '}
              <span className="text-gradient">Chamod</span>
            </motion.h1>

            {/* Typewriter line */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="text-xl sm:text-2xl font-medium text-gray-700 mb-6 h-9 flex items-center"
            >
              <span>{typed}</span>
              <span className="ml-0.5 inline-block w-0.5 h-6 bg-gray-700 animate-pulse" />
            </motion.div>

            <motion.p
              variants={fadeUp} initial="hidden" animate="show" custom={3}
              className="text-[15px] text-gray-500 leading-relaxed mb-10 max-w-lg"
            >
              A passionate engineer with a strong interest in building scalable web applications and intelligent systems.
            </motion.p>

            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={4}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <button
                onClick={scrollToProjects}
                className="flex items-center gap-2 px-6 py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-colors"
              >
                View My Work
                <ArrowDown size={15} />
              </button>
              <a
                href={personalInfo.cvUrl}
                download
                className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
              >
                <Download size={15} />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={5}
              className="flex items-center gap-3"
            >
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-gray-900 hover:border-gray-300 shadow-sm text-sm transition-colors">
                <FaGithub size={15} />
                GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-gray-900 hover:border-gray-300 shadow-sm text-sm transition-colors">
                <FaLinkedin size={15} />
                LinkedIn
              </a>
              <a href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-gray-900 hover:border-gray-300 shadow-sm text-sm transition-colors">
                <Mail size={15} />
                Email
              </a>
            </motion.div>
          </div>

          {/* Right: Profile image */}
          <ProfileImage />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-300"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
