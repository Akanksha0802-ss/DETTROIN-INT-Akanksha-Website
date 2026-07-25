import { useEffect } from 'react'
import AOS from 'aos'
import { Images } from 'lucide-react'
import galleryData from '../../data/galleryData'

const GalleryGrid = () => {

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
            Our Memories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Moments That Matter
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Every picture tells a story of growth, achievement 
            and joy at Pavna School.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 
          lg:grid-cols-4 gap-6">
          {galleryData.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="group rounded-2xl overflow-hidden border 
                border-gray-100 hover:shadow-xl 
                transition-all duration-300 cursor-pointer">

              {/* Image Placeholder */}
              <div className={`${item.bg} h-48 flex flex-col items-center 
                justify-center group-hover:scale-105 
                transition-transform duration-300`}>
                <Images size={40} className={`${item.text} opacity-50`} />
                <p className={`${item.text} text-xs font-medium mt-2`}>
                  Photos Coming Soon
                </p>
              </div>

              {/* Card Info */}
              <div className="bg-white p-4">
                <h3 className="font-bold text-primary text-sm 
                  font-poppins mb-1 group-hover:text-accent 
                  transition-colors duration-300">
                  {item.category}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* View Full Gallery Link */}
        <div className="text-center mt-12" data-aos="fade-up">
          <a
            href="https://pavnaschoolaligarh.com/profile-gallery/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-8 py-3 
              rounded-full font-semibold text-sm hover:bg-accent 
              transition-all duration-300">
            View Full Gallery
          </a>
        </div>

      </div>
    </section>
  )
}

export default GalleryGrid
