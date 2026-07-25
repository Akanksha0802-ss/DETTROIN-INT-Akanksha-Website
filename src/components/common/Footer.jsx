import { Link } from 'react-router-dom'
import { Phone, MapPin, ExternalLink } from 'lucide-react'
import campusData from '../../data/campusData'

const Footer = () => {
  return (
    <footer className="bg-[#0a1628] text-white">

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 — Brand */}
          <div>
            <h2 className="text-2xl font-bold font-poppins mb-2">
              Pavna <span className="text-accent">School</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Nurturing Future Leaders Through Holistic Education. 
              Aligarh's most trusted CBSE institution since 1998.
            </p>
            <span className="text-accent text-sm font-medium">
              #BeYourself
            </span>
          </div>

          {/* Column 2 — About */}
          <div>
            <h3 className="text-white font-semibold font-poppins 
              mb-4 text-base uppercase tracking-wider">
              About
            </h3>
            <ul className="space-y-2">
              {[
                { name: 'Overview', path: '/about' },
                { name: 'CBSE & School Policies', path: '/about' },
                { name: 'School Managing Committee', path: '/about' },
                { name: 'Blog', path: '/about' },
                { name: 'Contact Us', path: '/contact' },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="text-gray-400 text-sm hover:text-accent 
                      transition-colors duration-200">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Admissions */}
          <div>
            <h3 className="text-white font-semibold font-poppins 
              mb-4 text-base uppercase tracking-wider">
              Admissions
            </h3>
            <ul className="space-y-2">
              {[
                { name: 'Admission Process', path: '/admissions' },
                { name: 'Apply Online', path: '/admissions' },
                { name: 'Fee Structure', path: '/admissions' },
                { name: 'Interaction Syllabus', path: '/admissions' },
                { name: 'FAQ', path: '/admissions' },
                { name: 'Download Prospectus', path: '/admissions' },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="text-gray-400 text-sm hover:text-accent 
                      transition-colors duration-200">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Campuses */}
          <div>
            <h3 className="text-white font-semibold font-poppins 
              mb-4 text-base uppercase tracking-wider">
              Our Campuses
            </h3>
            <ul className="space-y-4">
              {campusData.map((campus, index) => (
                <li key={index}>
                  <p className="text-white text-sm font-medium mb-1">
                    {campus.name}
                  </p>
                  <p className="text-gray-400 text-xs flex gap-1">
                    <MapPin size={12} className="mt-0.5 flex-shrink-0 
                      text-accent" />
                    {campus.address}
                  </p>
                  <a
                    href={`tel:${campus.phone}`}
                    className="text-gray-400 text-xs flex gap-1 mt-1 
                      hover:text-accent transition-colors duration-200">
                    <Phone size={12} className="mt-0.5 flex-shrink-0" />
                    {campus.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white border-opacity-10">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col 
          sm:flex-row justify-between items-center gap-3">

          <p className="text-gray-500 text-xs">
            © 2026 Pavna School. All Rights Reserved.
          </p>

          <div className="flex gap-4">
            <a
              href="https://pavnaschoolaligarh.com/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 text-xs hover:text-accent 
                transition-colors duration-200">
              Privacy Policy
            </a>
            <a
              href="https://pavnaschoolaligarh.com/term-and-condition/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 text-xs hover:text-accent 
                transition-colors duration-200">
              Terms of Service
            </a>
          </div>

        </div>
      </div>

    </footer>
  )
}

export default Footer
