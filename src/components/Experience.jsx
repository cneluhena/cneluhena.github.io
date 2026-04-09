import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase } from 'lucide-react'
import { SectionTitle } from './About'
import { experience } from '../data/portfolio'

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <SectionTitle label="Experience" title="Work History"
            subtitle="Professional experience building real-world solutions." />
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-gray-300 via-gray-200 to-transparent" />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
                className="relative pl-16"
              >
                <div className="absolute left-4 top-5 w-4 h-4 rounded-full bg-black -translate-x-1/2 ring-4 ring-gray-50" />

                <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-gray-900 font-semibold text-lg">{job.role}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Briefcase size={13} className="text-gray-400" />
                        <span className="text-gray-600 text-sm font-medium">{job.company}</span>
                        <span className="text-gray-300">·</span>
                        <span className="text-gray-400 text-sm">{job.period}</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-gray-500 text-xs font-medium capitalize">
                      {job.type}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <span key={tech}
                        className="px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-xs border border-gray-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
