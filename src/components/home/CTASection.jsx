import { useEffect } from 'react'
import AOS from 'aos'

const CTASection = () => {

  useEffect(() => {
    AOS.init({ duration: 900, once: true })
  }, [])

  return (
    <section className="bg-gradient-to-br from-[#0a1628] via-[#1A3C6E] 
      to-[#0d2b4e] py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">

        {/* Badge */}
        <div
          data-aos="fade-down"
          className="inline-block bg-accent bg-opacity-20 border 
            border-accent text-accent text-sm font-medium px-4 py-1 
            rounded-full mb-6">
          Inspiring Students To Learn, Grow And Lead
        </div>

        {/* Heading */}
        <h2
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-3xl md:text-5xl font-bold text-white 
            font-poppins leading-tight mb-6">
          Begin Your Journey <br />
          <span className="text-accent">At Pavna School</span>
        </h2>

        {/* Subtext */}
        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Step into a world of limitless possibilities. Join a vibrant 
          community of scholars, innovators, and future leaders today.
        </p>

        {/* Buttons */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="flex flex-col sm:flex-row gap-4 justify-center">

          {/* Apply Now */}
          <a
            href="https://entab.online/r-pvsalg"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-white px-8 py-3 rounded-full 
              font-semibold text-base hover:bg-orange-500 
              transition-all duration-300 hover:shadow-lg 
              hover:shadow-orange-400/30">
            Apply Now
          </a>

          {/* Download Brochure */}
          <a
            href="https://pavnaschoolaligarh.com/wp-content/uploads/2026/05/pavna-prospectus-2.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white px-8 py-3 
              rounded-full font-semibold text-base hover:bg-white 
              hover:text-primary transition-all duration-300">
            Download Brochure
          </a>

        </div>

      </div>
    </section>
  )
}

export default CTASection
