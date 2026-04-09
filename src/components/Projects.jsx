import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaGithub } from 'react-icons/fa'
import { ArrowRight, ExternalLink, Star } from 'lucide-react'
import { SectionTitle } from './About'
import { projects } from '../data/portfolio'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all flex flex-col"
    >
      {/* Top line on hover */}
      <div className="h-0.5 w-full bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {project.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-100 border border-gray-200 text-gray-500 text-xs font-medium z-10">
          <Star size={10} />
          Featured
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <span className="self-start px-3 py-1 rounded-full text-xs font-medium border border-gray-200 bg-gray-50 text-gray-500 mb-4">
          {project.category}
        </span>

        <h3 className="text-gray-900 font-bold text-lg mb-2 group-hover:text-black transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">
          {project.shortDesc}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span key={t} className="px-2.5 py-1 rounded-lg bg-gray-100 text-gray-500 text-xs border border-gray-200">
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link to={`/project/${project.id}`}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors">
            View Details
            <ArrowRight size={14} />
          </Link>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="p-2.5 bg-gray-100 border border-gray-200 rounded-xl text-gray-400 hover:text-gray-900 hover:border-gray-300 transition-colors" title="GitHub">
              <FaGithub size={16} />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="p-2.5 bg-gray-100 border border-gray-200 rounded-xl text-gray-400 hover:text-gray-900 hover:border-gray-300 transition-colors" title="Live Demo">
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <SectionTitle label="Portfolio" title="Projects"
            subtitle="A selection of things I've built — from web apps to ML models." />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors ${
                filter === cat
                  ? 'bg-black text-white'
                  : 'bg-white border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300'
              }`}>
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
