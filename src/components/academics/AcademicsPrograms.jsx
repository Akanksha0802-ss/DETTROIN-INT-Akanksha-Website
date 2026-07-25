import { useEffect } from 'react'
import AOS from 'aos'
import academicsData from '../../data/academicsData'

const AcademicsPrograms = () => {

  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  return (
    <section className="bg-[#F9FAFB] py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="text-accent font-semibold uppercase 
            tracking-widest text-sm">
            What We Teach
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Academic Programs
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Our curriculum is designed to develop critical thinking, 
            creativity and leadership in every student.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {academicsData.programs.map((program, index) => {
            const Icon = program.icon
            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="bg-white rounded-2xl p-6 border border-gray-100
                  hover:shadow-xl hover:-translate-y-1 
                  transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl flex items-center 
                  justify-center mb-4 ${program.color}`}>
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-primary text-base 
                  font-poppins mb-2">
                  {program.title}
                </h3>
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

export default AcademicsPrograms
