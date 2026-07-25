import AOS from 'aos'
import { useEffect } from 'react'
import statsData from '../../data/statsData'

const StatsSection = () => {

  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  return (
    <section className="bg-primary py-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <p
          data-aos="fade-up"
          className="text-center text-accent font-semibold 
            uppercase tracking-widest text-sm mb-10">
          Impact of Pavna School Legacy
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {statsData.map((stat, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-white bg-opacity-10 border border-white 
                border-opacity-20 rounded-2xl p-6 text-center 
                hover:bg-opacity-20 hover:scale-105 
                transition-all duration-300 cursor-default">

              <h3 className="text-3xl font-bold text-accent font-poppins">
                {stat.number}
              </h3>
              <p className="text-white text-sm mt-2 font-medium">
                {stat.label}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default StatsSection
