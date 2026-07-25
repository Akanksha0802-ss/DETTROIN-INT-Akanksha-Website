import { useEffect } from 'react'
import AOS from 'aos'
import { CheckCircle } from 'lucide-react'
import admissionsData from '../../data/admissionsData'

const AdmissionSteps = () => {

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
            How To Apply
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Admission Process
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Follow these simple steps to secure your child's admission 
            at Pavna School.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {admissionsData.steps.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-white rounded-2xl p-6 border border-gray-100
                hover:shadow-xl hover:-translate-y-1 
                transition-all duration-300">

              {/* Step Number */}
              <span className="text-5xl font-bold text-accent 
                opacity-20 font-poppins">
                {item.step}
              </span>

              {/* Icon */}
              <div className="my-3">
                <CheckCircle size={28} className="text-accent" />
              </div>

              {/* Title */}
              <h3 className="font-bold text-primary text-base 
                font-poppins mb-2">
                {item.title}
              </h3>

              {/* Desc */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default AdmissionSteps
