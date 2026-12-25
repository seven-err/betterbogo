import Hero from '../components/sections/Hero';
import PopularStartingPoints from '../components/home/PopularStartingPoints';
import CityDataSection from '../components/home/CityDataSection';
import ServicesSection from '../components/home/ServicesSection';
import CityLeadershipSection from '../components/home/CityLeadershipSection';
import CityHistorySection from '../components/home/CityHistorySection';
import MissionVisionSection from '../components/home/MissionVisionSection';
import Sources from '../components/layout/Sources';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  return (
    <>
      <SEO
        title="Home"
        description="Community-powered civic portal for the City of Bogo, Cebu (Region VII). Access local government services, officials, and barangay information."
        keywords="Bogo City, City of Bogo, Cebu, BetterBogo, BetterGov.ph, Region VII, local government, public services"
      />
      <main className="flex-grow">
        <Hero />
        <PopularStartingPoints />
        <CityDataSection />
        <ServicesSection />
        <CityLeadershipSection />
        <CityHistorySection />
        <MissionVisionSection />
        <Sources />
      </main>
    </>
  );
};

export default Home;
