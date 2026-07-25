import { useEffect } from 'react'
import AOS from 'aos'

const ContactHero = () => {

  useEffect(() => {
    AOS.init({ duration: 900, once: true })
  }, [])

  return (
    <section className="bg-gradient-to-br from-[#0a1628] via-[#1A3C6E] 
      to-[#0d2b4e] py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">

        <span
          data-aos="fade-down"
          className="inline-block bg-accent bg-opacity-20 border 
            border-accent text-accent text-sm font-medium px-4 py-1 
            rounded-full mb-6">
          Get In Touch
        </span>

        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-4xl md:text-5xl font-bold text-white 
            font-poppins leading-tight mb-6">
          Contact <span className="text-accent">Us</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-gray-300 text-lg max-w-2xl mx-auto">
          We'd love to hear from you. Reach out to us for admissions, 
          enquiries or any other information.
        </p>

      </div>
    </section>
  )
}

export default ContactHero
