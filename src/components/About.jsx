import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, GraduationCap, Code2, Cpu } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

const cards = [
  { icon: Code2,         title: 'Full Stack Dev',  desc: 'React, Next.js, Node.js, and databases — end-to-end.' },
  { icon: Cpu,           title: 'ML Enthusiast',   desc: 'Computer vision, forecasting, and intelligent automation.' },
  { icon: GraduationCap, title: 'Data Science',    desc: 'Third-year undergrad specializing in Data Science.' },
  { icon: MapPin,        title: 'Sri Lanka',        desc: 'Based in Negombo, open to remote worldwide.' },
]

export function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <span className="text-xs font-semibold tracking-[0.3em] text-gray-400 uppercase">{label}</span>
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3 mb-4">{title}</h2>
      {subtitle && <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">{subtitle}</p>}
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <SectionTitle label="About Me" title="Who I Am"
            subtitle="A developer who loves turning complex ideas into elegant, performant software." />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }} className="space-y-6"
          >
            <p className="text-gray-600 leading-relaxed text-[15px]">{personalInfo.bio}</p>
            <p className="text-gray-600 leading-relaxed text-[15px]">{personalInfo.bio2}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={personalInfo.cvUrl} download
                className="px-5 py-2.5 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors">
                Download Resume
              </a>
              <a href={`mailto:${personalInfo.email}`}
                className="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium rounded-xl transition-colors shadow-sm">
                Get In Touch
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {cards.map((card, i) => (
              <motion.div key={card.title}
                initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition-shadow cursor-default"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <card.icon className="text-gray-600" size={18} />
                </div>
                <h3 className="text-gray-800 font-semibold text-sm mb-1">{card.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
