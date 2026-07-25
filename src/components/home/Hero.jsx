import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Hero = () => {

  
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    })
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center
      bg-gradient-to-br from-[#0a1628] via-[#1A3C6E] to-[#0d2b4e]">

     
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent opacity-10 
        rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 opacity-10 
        rounded-full blur-3xl"></div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">

        {/* Badge */}
        <div
          data-aos="fade-down"
          className="inline-block bg-accent bg-opacity-20 border border-accent 
            text-accent text-sm font-medium px-4 py-1 rounded-full mb-6">
          #BeYourself — Est. 1998
        </div>

        {/* Main Heading */}
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-4xl md:text-6xl font-bold text-white font-poppins 
            leading-tight mb-6">
          Nurturing Future
          <span className="text-accent"> Leaders </span>
          Through Holistic Education
        </h1>

        {/* Subtext */}
        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Empowering students with knowledge, values, and skills to thrive 
          in an ever-changing world. Join Pavna School — Aligarh's most 
          trusted CBSE institution since 1998.
        </p>

        {/* CTA Buttons */}
        <div
          data-aos="fade-up"
          data-aos-delay="600"
          className="flex flex-col sm:flex-row gap-4 justify-center">

          {/* Apply Now */}
          <a
            href="https://pavnaschoolaligarh.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-white px-8 py-3 rounded-full font-semibold 
              text-base hover:bg-orange-500 transition-all duration-300 
              hover:shadow-lg hover:shadow-orange-400/30">
            Apply Now
          </a>

          {/* Download Brochure */}
          <a
            href="https://pavnaschoolaligarh.com/wp-content/uploads/2026/05/pavna-prospectus-2.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white px-8 py-3 rounded-full 
              font-semibold text-base hover:bg-white hover:text-primary 
              transition-all duration-300">
            Download Brochure
          </a>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 
        animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex 
          justify-center pt-2">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>

    </section>
  )
}

export default Hero
