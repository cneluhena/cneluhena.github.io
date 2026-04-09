import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
import { FaGithub } from 'react-icons/fa'
import { ArrowLeft, ExternalLink, CheckCircle2, Tag, Star } from 'lucide-react'
import { projects } from '../data/portfolio'

function ImagePlaceholder({ title, index }) {
  return (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl font-bold text-gray-200 mb-2">{index + 1}</div>
        <div className="text-gray-400 text-sm px-4">{title}</div>
      </div>
    </div>
  )
}

export default function ProjectPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-gray-900 text-2xl font-bold mb-4">Project not found</h2>
          <Link to="/" className="text-gray-500 hover:text-gray-900 transition-colors">Back to Home</Link>
        </div>
      </div>
    )
  }

  const otherProjects = projects.filter((p) => p.id !== project.id).slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pt-20 bg-white"
    >
      {/* Header area — clean flat background */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <button onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors mb-10 group">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm">Back to Projects</span>
            </button>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Info */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="px-3 py-1 rounded-full text-xs font-medium border border-gray-200 bg-white text-gray-500">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-500 text-xs font-medium">
                    <Star size={10} />
                    Featured
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-5 leading-tight">
                {project.title}
              </h1>

              <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                {project.fullDesc}
              </p>

              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Tag size={13} className="text-gray-400" />
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t}
                      className="px-3 py-1.5 rounded-lg bg-white text-gray-600 text-sm border border-gray-200 hover:border-gray-400 hover:text-gray-900 transition-colors">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors">
                    <FaGithub size={16} />
                    View on GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium rounded-xl transition-colors shadow-sm">
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>

            {/* Right: Image Carousel */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }} className="relative">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg shadow-black/5">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay, EffectFade]}
                  navigation pagination={{ clickable: true }}
                  autoplay={{ delay: 4000, disableOnInteraction: false }}
                  loop={project.images.length > 1} effect="fade"
                  className="w-full aspect-video"
                >
                  {project.images.map((img, i) => (
                    <SwiperSlide key={i}>
                      <div className="w-full h-full relative bg-gray-100">
                        <img src={img} alt={`${project.title} screenshot ${i + 1}`}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.target.style.display = 'none'
                            e.target.nextSibling.style.display = 'flex'
                          }}
                        />
                        <div style={{ display: 'none' }} className="absolute inset-0">
                          <ImagePlaceholder title={project.title} index={i} />
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white border border-gray-200 shadow-sm rounded-full text-xs text-gray-400">
                {project.images.length} screenshot{project.images.length !== 1 ? 's' : ''}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-3">
            <CheckCircle2 size={18} className="text-gray-400" />
            Key Features
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {project.highlights.map((highlight, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                className="flex items-start gap-3 p-4 bg-gray-50 border border-gray-200 rounded-xl"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0 mt-1.5" />
                <span className="text-gray-600 text-sm leading-relaxed">{highlight}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Other Projects */}
      {otherProjects.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 py-12 border-t border-gray-200">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <h2 className="text-lg font-bold text-gray-900 mb-8">Other Projects</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {otherProjects.map((p) => (
                <Link key={p.id} to={`/project/${p.id}`}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all block">
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-gray-200 text-gray-400 bg-white">
                    {p.category}
                  </span>
                  <h3 className="text-gray-800 font-semibold mt-3 mb-2 text-sm">{p.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{p.shortDesc}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}
