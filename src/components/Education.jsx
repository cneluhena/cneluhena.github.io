import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookOpen, Award } from 'lucide-react'
import { SectionTitle } from './About'
import { education } from '../data/portfolio'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <SectionTitle label="Education" title="Academic Background"
            subtitle="Formal education and continuous learning journey." />
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-gray-300 via-gray-200 to-transparent" />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
                className="relative pl-16"
              >
                <div className="absolute left-4 top-5 w-4 h-4 rounded-full bg-black -translate-x-1/2 ring-4 ring-white" />

                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-gray-900 font-semibold text-lg">{edu.degree}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <BookOpen size={13} className="text-gray-400" />
                        <span className="text-gray-600 text-sm font-medium">{edu.institution}</span>
                        <span className="text-gray-300">·</span>
                        <span className="text-gray-400 text-sm">{edu.period}</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-500 text-xs font-medium flex items-center gap-1">
                      <Award size={11} />
                      {edu.gpa}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{edu.description}</p>
                  {edu.specialization && (
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Specialization</span>
                      <span className="px-3 py-1 rounded-full bg-white text-gray-600 text-xs border border-gray-200">
                        {edu.specialization}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
