import { color, motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { SectionTitle } from './About'
import { FaPython, FaJava,FaGitAlt , FaNodeJs, FaDocker, FaAws } from 'react-icons/fa'
import { IoLogoJavascript } from "react-icons/io5";
import { GrOracle } from "react-icons/gr";
import { RiReactjsLine } from 'react-icons/ri'
import { TbBrandNextjs } from 'react-icons/tb'
import { SiSpringboot, SiFlyway , SiKeycloak, SiMongodb, SiMysql, SiQuarkus, SiPostgresql, SiOpencv, SiScikitlearn, SiTypescript } from 'react-icons/si'

const techStack = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: RiReactjsLine, color: '#61dafb' },
      { name: 'Next.js', icon: TbBrandNextjs, color: '#111' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6db33f' },
      { name: 'Node.js', icon: FaNodeJs, color: '#68a063' },
      { name: 'Quarkus', icon: SiQuarkus, color: '#4695EB' },

    ],
  },
  {
    category: 'Languages',
    items: [
      { name: 'Python', icon: FaPython, color: '#f7c948' },
      { name: 'Java', icon: FaJava, color: '#f89820' },
      { name: 'JavaScript', icon: IoLogoJavascript, color: '#f0db4f' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },

    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479a1' },
      { name: 'Oracle', icon: GrOracle, color: '#C74634' },
    ],
  },
  {
    category: 'ML / Vision',
    items: [
      { name: 'OpenCV', icon: SiOpencv, color: '#5c3ee8' },
      { name: 'Scikit-learn', icon: SiScikitlearn, color: '#f89939' },
    ],
  },
  {
    category: 'Tools & Services',
    items: [
      { name: 'Docker', icon: FaDocker, color: '#2496ed' },
      { name: 'Keycloak', icon: SiKeycloak },
      { name: 'FlyWay', icon: SiFlyway, },
      { name: 'Git', icon: FaGitAlt, color: '#f34f29' },

    ],
  },
  {
    category: 'Cloud Services',
    items: [
      { name: 'AWS', icon: FaAws },
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <SectionTitle label="Tech Stack" title="Skills & Technologies"
            subtitle="The tools and technologies I work with to build modern, scalable applications." />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techStack.map((group, gi) => (
            <motion.div key={group.category}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-md hover:-translate-y-1 transition-all cursor-default"
            >
              <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-5">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-4">
                {group.items.map((item) => (
                  <motion.div key={item.name}
                    whileHover={{ scale: 1.1, y: -4 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center">
                      <item.icon size={24} color={item.color} />
                    </div>
                    <span className="text-xs text-gray-400">{item.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
