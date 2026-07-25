import { useEffect } from 'react'
import AOS from 'aos'
import guestsData from '../../data/guestsData'

const DistinguishedGuests = () => {

  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  return (
    <section className="bg-[#F9FAFB] py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="text-accent font-semibold uppercase 
            tracking-widest text-sm">
            Our Honoured Visitors
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Distinguished Guests At Pavna School
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-base">
            We have been privileged to host some of India's most 
            inspiring leaders, athletes, and visionaries.
          </p>
        </div>

        {/* Guests Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 
          md:grid-cols-3 lg:grid-cols-4 gap-4">
          {guestsData.map((guest, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 50}
              className="bg-white rounded-2xl p-5 border border-gray-100
                hover:shadow-lg hover:border-accent hover:-translate-y-1
                transition-all duration-300 cursor-default">

              {/* Avatar Initial */}
              <div className="w-10 h-10 rounded-full bg-primary 
                flex items-center justify-center mb-3">
                <span className="text-white font-bold text-sm">
                  {guest.name.charAt(0)}
                </span>
              </div>

              {/* Name */}
              <h3 className="font-bold text-primary text-sm 
                font-poppins leading-snug">
                {guest.name}
              </h3>

              {/* Title */}
              <p className="text-gray-500 text-xs mt-1">
                {guest.title}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default DistinguishedGuests
