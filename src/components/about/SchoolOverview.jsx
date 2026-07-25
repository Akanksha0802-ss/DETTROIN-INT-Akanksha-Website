import { useEffect } from 'react'
import AOS from 'aos'
import { BookOpen, Users, Award, Globe } from 'lucide-react'

const SchoolOverview = () => {

  useEffect(() => {
    AOS.init({ duration: 900, once: true })
  }, [])

  return (
    <section className="bg-[#F9FAFB] py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="text-accent font-semibold uppercase 
            tracking-widest text-sm">
            Our Story
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Welcome To Pavna School, Aligarh
          </h2>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 
          items-center mb-16">

          {/* Left — Text */}
          <div data-aos="fade-right">
            <p className="text-gray-600 text-base leading-relaxed mb-4">
              Founded in <strong>1998</strong> by{' '}
              <strong>Shri Pawan Jain</strong> (Founder, Pavna Group), 
              Pavna School — formerly DPS Aligarh — began as a dream 
              to provide innovative, world-class education, shaping 
              young minds in a supportive environment.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-4">
              We strive to ignite a passion for learning and develop 
              practical skills for a rapidly evolving world. Our cultural 
              tapestry cohesively envelops a nurturing, inclusive community 
              where every student is empowered to achieve their full potential.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              Guided by our commitment to excellence, we dedicate ourselves 
              to preparing students to be ethical, knowledgeable, and 
              impactful leaders, ready to contribute to society and excel 
              in their chosen fields.
            </p>
          </div>

          {/* Right — Vision Mission Cards */}
          <div data-aos="fade-left" data-aos-delay="200"
            className="grid grid-cols-2 gap-4">

            {[
              {
                icon: BookOpen,
                title: 'Our Vision',
                desc: 'To be a globally recognized institution fostering academic excellence and holistic growth.',
                color: 'text-blue-600 bg-blue-50',
              },
              {
                icon: Globe,
                title: 'Our Mission',
                desc: 'Empowering students with knowledge, values and skills to thrive in an evolving world.',
                color: 'text-orange-600 bg-orange-50',
              },
              {
                icon: Award,
                title: 'Our Values',
                desc: 'Integrity, excellence, inclusivity and compassion guide everything we do.',
                color: 'text-green-600 bg-green-50',
              },
              {
                icon: Users,
                title: 'Our Community',
                desc: 'A nurturing family of 30,000+ learners, 250+ educators and 20,000+ parents.',
                color: 'text-purple-600 bg-purple-50',
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <div key={index}
                  className="bg-white rounded-2xl p-5 shadow-sm 
                    border border-gray-100 hover:shadow-md 
                    transition-all duration-300">
                  <div className={`w-10 h-10 rounded-xl flex items-center 
                    justify-center mb-3 ${item.color}`}>
                    <Icon size={20} />
                  </div>
                  <h4 className="font-bold text-primary text-sm 
                    font-poppins mb-1">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              )
            })}

          </div>
        </div>

      </div>
    </section>
  )
}

export default SchoolOverview
