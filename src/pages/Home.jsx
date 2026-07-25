import Hero from '../components/home/Hero'
import StatsSection from '../components/home/StatsSection'
import WelcomeSection from '../components/home/WelcomeSection'
import ProgramsSection from '../components/home/ProgramsSection'
import DistinguishedGuests from '../components/home/DistinguishedGuests'
const Home = () => {
  return (
    <div>
        <Hero />
        <StatsSection />
        <WelcomeSection />
        <ProgramsSection />
        <DistinguishedGuests />
    </div>
  )
}

export default Home