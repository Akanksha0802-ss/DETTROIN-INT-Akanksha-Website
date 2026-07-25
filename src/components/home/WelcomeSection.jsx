import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos'

const WelcomeSection = () => {

  useEffect(() => {
    AOS.init({ duration: 900, once: true })
  }, [])

  return (
    <section className="bg-[#F9FAFB] py-20 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 
        gap-12 items-center">

        {/* Left — Text Content */}
        <div data-aos="fade-right">

          {/* Badge */}
          <span className="text-accent font-semibold uppercase tracking-widest 
            text-sm">
            Welcome To Pavna School
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3 mb-6 leading-tight">
            A Legacy of Excellence <br />
            <span className="text-accent">Since 1998</span>
          </h2>

          <p className="text-gray-600 text-base leading-relaxed mb-4">
            Founded in 1998 by <strong>Shri Pawan Jain</strong> (Founder, Pavna Group), 
            Pavna School — formerly DPS Aligarh — began as a dream to provide 
            innovative, world-class education, shaping young minds in a 
            supportive environment.
          </p>

          <p className="text-gray-600 text-base leading-relaxed mb-6">
            We strive to ignite a passion for learning and develop practical 
            skills for a rapidly evolving world. Our inclusive community empowers 
            every student to achieve their full potential.
          </p>

          <Link
            to="/about"
            className="inline-block bg-primary text-white px-6 py-3 
              rounded-full font-semibold text-sm hover:bg-accent 
              transition-all duration-300">
            Read More
          </Link>

        </div>

        {/* Right — Highlights Card */}
        <div data-aos="fade-left" data-aos-delay="200">
          <div className="bg-white rounded-3xl shadow-xl p-8 border 
            border-gray-100">

            <h3 className="text-primary font-bold text-xl font-poppins mb-6">
              Why Pavna School?
            </h3>

            {[
              { title: 'CBSE Curriculum', desc: 'Nationally recognized board with strong academic foundation' },
              { title: 'Holistic Development', desc: 'Sports, arts, music and co-curricular activities' },
              { title: 'AI & Robotics', desc: 'Future-ready learning with modern technology' },
              { title: 'Boarding Facility', desc: 'Safe and nurturing residential campus life' },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 mb-5 last:mb-0">
                <div className="w-3 h-3 rounded-full bg-accent mt-1.5 
                  flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-primary text-sm">
                    {item.title}
                  </p>
                  <p className="text-gray-500 text-sm mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  )
}

export default WelcomeSection
