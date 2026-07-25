import { useEffect } from 'react'
import AOS from 'aos'
import programsData from '../../data/programsData'

const ProgramsSection = () => {

  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="text-accent font-semibold uppercase 
            tracking-widest text-sm">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Offering Global-Standard Learning
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-base">
            A quick insight into our students' learning path — 
            designed for the leaders of tomorrow.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programsData.map((program, index) => {
            const Icon = program.icon
            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                className="group bg-[#F9FAFB] rounded-2xl p-6 
                  hover:shadow-xl hover:-translate-y-1 
                  transition-all duration-300 cursor-default border 
                  border-gray-100">

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center 
                  justify-center mb-4 ${program.color}`}>
                  <Icon size={24} />
                </div>

                {/* Title */}
                <h3 className="font-bold text-primary text-base 
                  font-poppins mb-2 group-hover:text-accent 
                  transition-colors duration-300">
                  {program.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed">
                  {program.desc}
                </p>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default ProgramsSection
