import { useEffect } from 'react'
import AOS from 'aos'

const AdmissionsHero = () => {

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
          Admissions Open 2025-26
        </span>

        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-4xl md:text-5xl font-bold text-white 
            font-poppins leading-tight mb-6">
          Begin Your Journey
          <span className="text-accent"> At Pavna</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
          Join a vibrant community of scholars, innovators and future 
          leaders. Start your application process today.
        </p>

        {/* CTA Buttons */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://entab.online/r-pvsalg"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-white px-8 py-3 rounded-full 
              font-semibold hover:bg-orange-500 transition-all duration-300">
            Apply Now
          </a>
          <a
            href="https://pavnaschoolaligarh.com/wp-content/uploads/2026/05/pavna-prospectus-2.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white px-8 py-3 
              rounded-full font-semibold hover:bg-white hover:text-primary 
              transition-all duration-300">
            Download Prospectus
          </a>
        </div>

      </div>
    </section>
  )
}

export default AdmissionsHero
