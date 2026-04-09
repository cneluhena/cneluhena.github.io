import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Mail, Phone, MapPin, Download } from 'lucide-react'
import { SectionTitle } from './About'
import { personalInfo } from '../data/portfolio'

const contactItems = [
  { icon: Mail,   label: 'Email',    value: personalInfo.email,    href: `mailto:${personalInfo.email}` },
  { icon: Phone,  label: 'Phone',    value: personalInfo.phone,    href: `tel:${personalInfo.phone}` },
  { icon: MapPin, label: 'Location', value: personalInfo.location, href: null },
]

const socialLinks = [
  { icon: FaGithub,   label: 'GitHub',   href: personalInfo.github },
  { icon: FaLinkedin, label: 'LinkedIn', href: personalInfo.linkedin },
  { icon: Mail,       label: 'Email',    href: `mailto:${personalInfo.email}` },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <SectionTitle label="Contact" title="Get In Touch"
            subtitle="I'm open to new opportunities, collaborations, and interesting projects. Let's talk." />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }} className="space-y-6">
            <p className="text-gray-500 leading-relaxed text-sm">
              Whether you have a project in mind, want to collaborate, or just want to say hi —
              my inbox is always open. I'll get back to you quickly.
            </p>

            <div className="space-y-3">
              {contactItems.map((item) => {
                const Inner = (
                  <div className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-sm transition-all">
                    <div className="w-9 h-9 bg-white border border-gray-200 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                      <item.icon className="text-gray-500" size={16} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-0.5">{item.label}</div>
                      <div className="text-gray-700 text-sm">{item.value}</div>
                    </div>
                  </div>
                )
                return item.href
                  ? <a key={item.label} href={item.href}>{Inner}</a>
                  : <div key={item.label}>{Inner}</div>
              })}
            </div>

            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-100 border border-gray-200 rounded-xl text-gray-400 hover:text-gray-900 hover:border-gray-300 transition-colors"
                  title={s.label}>
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center">
              <div className="w-14 h-14 mx-auto mb-5 bg-black rounded-2xl flex items-center justify-center">
                <Download size={24} className="text-white" />
              </div>
              <h3 className="text-gray-900 font-bold text-xl mb-2">Download My Resume</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Get a detailed overview of my experience, skills, and projects in PDF format.
              </p>
              <a href={personalInfo.cvUrl} download
                className="inline-flex items-center gap-2 px-8 py-3 bg-black text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors">
                <Download size={16} />
                Download CV / Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
