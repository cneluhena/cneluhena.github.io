import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Mail } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-black flex items-center justify-center text-white font-bold text-xs">
            CN
          </div>
          <span className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Chamod Neluhena
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><FaGithub size={18} /></a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><FaLinkedin size={18} /></a>
          <a href={`mailto:${personalInfo.email}`}
            className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
