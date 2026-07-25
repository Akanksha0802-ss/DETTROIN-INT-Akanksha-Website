import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import navLinks from '../../data/navLinks'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const prevLocationRef = useRef(location.pathname)

  // Scroll detect karo
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Mobile menu band karo jab route change ho
  useEffect(() => {
    if (prevLocationRef.current !== location.pathname) {
      prevLocationRef.current = location.pathname
      setIsOpen(false)
    }
  }, [location.pathname])

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 
      ${scrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary font-poppins">
              Pavna <span className="text-accent">School</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 hover:text-accent
                  ${location.pathname === link.path 
                    ? 'text-accent border-b-2 border-accent' 
                    : 'text-primary'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Apply Now Button — Desktop */}
          <div className="hidden md:block">
            <a
              href="https://entab.online/r-pvsalg"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-white px-5 py-2 rounded-full text-sm font-semibold 
                hover:bg-orange-500 transition-colors duration-200"
            >
              Apply Now
            </a>
          </div>

          {/* Hamburger Icon — Mobile */}
          <button
            className="md:hidden text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block py-2 text-sm font-medium border-b border-gray-100
                hover:text-accent transition-colors duration-200
                ${location.pathname === link.path ? 'text-accent' : 'text-primary'}`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://entab.online/r-pvsalg"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 bg-accent text-white text-center px-5 py-2 
              rounded-full text-sm font-semibold"
          >
            Apply Now
          </a>
        </div>
      )}

    </nav>
  )
}

export default Navbar
