import { useState, useEffect } from 'react'
import AOS from 'aos'
import { ChevronDown, ChevronUp } from 'lucide-react'
import admissionsData from '../../data/admissionsData'

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null)

  useEffect(() => {
    AOS.init({ duration: 800, once: true })
  }, [])

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="text-accent font-semibold uppercase 
            tracking-widest text-sm">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary 
            font-poppins mt-3">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {admissionsData.faqs.map((faq, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="border border-gray-200 rounded-2xl overflow-hidden">

              {/* Question */}
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between 
                  px-6 py-4 text-left bg-white hover:bg-[#F9FAFB] 
                  transition-colors duration-200">
                <span className="font-semibold text-primary text-sm 
                  font-poppins pr-4">
                  {faq.question}
                </span>
                {openIndex === index
                  ? <ChevronUp size={20} className="text-accent flex-shrink-0" />
                  : <ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
                }
              </button>

              {/* Answer */}
              {openIndex === index && (
                <div className="px-6 pb-4 bg-[#F9FAFB]">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Enquiry Link */}
        <div className="text-center mt-10" data-aos="fade-up">
          <p className="text-gray-500 text-sm mb-4">
            Still have questions? We're here to help.
          </p>
          <a
            href="https://inquiry.pavnaschoolaligarh.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-8 py-3 
              rounded-full font-semibold text-sm hover:bg-accent 
              transition-all duration-300">
            Send An Enquiry
          </a>
        </div>

      </div>
    </section>
  )
}

export default FAQSection
