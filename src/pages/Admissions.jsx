import AdmissionsHero from '../components/admissions/AdmissionsHero'
import AdmissionSteps from '../components/admissions/AdmissionSteps'
import FAQSection from '../components/admissions/FAQSection'

const Admissions = () => {
  return (
    <div className="pt-16">
      <AdmissionsHero />
      <AdmissionSteps />
      <FAQSection />
    </div>
  )
}

export default Admissions
