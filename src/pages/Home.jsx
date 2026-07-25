import Hero from '../components/home/Hero'
import StatsSection from '../components/home/StatsSection'
import WelcomeSection from '../components/home/WelcomeSection'
import ProgramsSection from '../components/home/ProgramsSection'
import DistinguishedGuests from '../components/home/DistinguishedGuests'
import CTASection from '../components/home/CTASection'
const Home = () => {
  return (
    <div>
        <Hero />
        <StatsSection />
        <WelcomeSection />
        <ProgramsSection />
        <DistinguishedGuests />
        <CTASection />
    </div>
  )
}

export default Home