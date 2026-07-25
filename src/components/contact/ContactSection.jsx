import { useEffect, useState } from 'react'
import AOS from 'aos'
import { Phone, MapPin, Mail, ExternalLink } from 'lucide-react'
import campusData from '../../data/campusData'

const ContactSection = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    window.open('https://inquiry.pavnaschoolaligarh.com/', '_blank')
  }

  return (
    <section className="bg-[#F9FAFB] py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Campus Cards */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="text-accent font-semibold uppercase 
            tracking-widest text-sm">
            Our Campuses
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Find Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {campusData.map((campus, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-white rounded-2xl p-6 border border-gray-100
                hover:shadow-xl transition-all duration-300">

              {/* Campus Number */}
              <span className="text-5xl font-bold text-accent 
                opacity-20 font-poppins">
                0{index + 1}
              </span>

              <h3 className="font-bold text-primary text-base 
                font-poppins mt-2 mb-4">
                {campus.name}
              </h3>

              {/* Address */}
              <div className="flex gap-3 mb-3">
                <MapPin size={16} className="text-accent mt-0.5 
                  flex-shrink-0" />
                <p className="text-gray-500 text-sm leading-relaxed">
                  {campus.address}
                </p>
              </div>

              {/* Phone */}
              <div className="flex gap-3 mb-4">
                <Phone size={16} className="text-accent mt-0.5 
                  flex-shrink-0" />
                <a
                  href={`tel:${campus.phone}`}
                  className="text-gray-500 text-sm hover:text-accent 
                    transition-colors duration-200">
                  {campus.phone}
                </a>
              </div>

              {/* Get Directions */}
              <a
                href={campus.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent 
                  text-sm font-medium hover:underline">
                Get Directions
                <ExternalLink size={14} />
              </a>

            </div>
          ))}
        </div>

        {/* Contact Form + Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 
          items-start">

          {/* Left — Form */}
          <div data-aos="fade-right">
            <h2 className="text-2xl font-bold text-primary 
              font-poppins mb-2">
              Send Us A Message
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Fill in the form below and we'll get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="name"
                placeholder="Your Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border 
                  border-gray-200 text-sm text-gray-700 
                  focus:outline-none focus:border-accent 
                  transition-colors duration-200 bg-white"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border 
                  border-gray-200 text-sm text-gray-700 
                  focus:outline-none focus:border-accent 
                  transition-colors duration-200 bg-white"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Your Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border 
                  border-gray-200 text-sm text-gray-700 
                  focus:outline-none focus:border-accent 
                  transition-colors duration-200 bg-white"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
                className="w-full px-4 py-3 rounded-xl border 
                  border-gray-200 text-sm text-gray-700 
                  focus:outline-none focus:border-accent 
                  transition-colors duration-200 bg-white resize-none"
              />

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 
                  rounded-xl font-semibold text-sm hover:bg-accent 
                  transition-all duration-300">
                Send Message
              </button>

            </form>
          </div>

          {/* Right — Info */}
          <div data-aos="fade-left" data-aos-delay="200">
            <h2 className="text-2xl font-bold text-primary 
              font-poppins mb-2">
              Quick Contact
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Reach out directly through any of these channels.
            </p>

            <div className="space-y-4">

              <div className="flex items-center gap-4 bg-white 
                rounded-2xl p-4 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-blue-50 
                  flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">
                    Main Campus
                  </p>
                  <a href="tel:8006409344"
                    className="text-primary font-semibold text-sm 
                      hover:text-accent transition-colors duration-200">
                    +91 8006409344
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white 
                rounded-2xl p-4 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-orange-50 
                  flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-orange-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">
                    Email
                  </p>
                  <p className="text-primary font-semibold text-sm">
                    info@pavnaschoolaligarh.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white 
                rounded-2xl p-4 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-green-50 
                  flex items-center justify-center flex-shrink-0">
                  <ExternalLink size={18} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">
                    Online Enquiry
                  </p>
                  <a
                    href="https://inquiry.pavnaschoolaligarh.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold text-sm 
                      hover:text-accent transition-colors duration-200">
                    Submit Enquiry Form
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default ContactSection
