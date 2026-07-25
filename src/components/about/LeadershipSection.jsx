import { useEffect } from 'react'
import AOS from 'aos'

const leaders = [
  {
    name: 'Ms. Priya Jain',
    role: 'Chairperson',
    message: `At Pavna School, we take pride in shaping not only bright minds 
      but also compassionate hearts. For us, education is a holistic journey 
      that extends beyond academic success, nurturing emotional well-being, 
      moral values, and resilience. We believe learning should be a joyful 
      and enriching experience, free from undue pressure. By fostering a 
      positive and stress-free environment, we empower students to explore 
      their unique potential with confidence.`,
    initial: 'P',
  },
  {
    name: 'Ms. Arti Jha',
    role: 'Principal',
    message: `I am pleased and privileged to be the principal of Pavna School, 
      Aligarh. Formerly known as DPS Aligarh, the institution has established 
      a reputation for academic and holistic excellence. Our country's education 
      is changing into a new form, shifting from content to concept. We are 
      committed and dedicated to overcoming this paradigm shift. The school is 
      embracing and adjusting the modifications in a comprehensive manner.`,
    initial: 'A',
  },
]

const LeadershipSection = () => {

  useEffect(() => {
    AOS.init({ duration: 900, once: true })
  }, [])

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="text-accent font-semibold uppercase 
            tracking-widest text-sm">
            School Board Of Management
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Leadership & Vision
          </h2>
        </div>

        {/* Leadership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="bg-[#F9FAFB] rounded-3xl p-8 border 
                border-gray-100 hover:shadow-xl 
                transition-all duration-300">

              {/* Avatar + Name */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary 
                  flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-2xl font-bold">
                    {leader.initial}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg 
                    font-poppins">
                    {leader.name}
                  </h3>
                  <span className="text-accent text-sm font-medium 
                    uppercase tracking-wider">
                    {leader.role}
                  </span>
                </div>
              </div>

              {/* Quote mark */}
              <p className="text-4xl text-accent font-serif leading-none 
                mb-2">"</p>

              {/* Message */}
              <p className="text-gray-600 text-sm leading-relaxed italic">
                {leader.message}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default LeadershipSection
