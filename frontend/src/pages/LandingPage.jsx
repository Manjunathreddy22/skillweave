import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/landing/HeroSection';
import StatsSection from '../components/landing/StatsSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import FeaturedProjectsSection from '../components/landing/FeaturedProjectsSection';
import RoleShowcaseSection from '../components/landing/RoleShowcaseSection';
import CtaBanner from '../components/landing/CtaBanner';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <HowItWorksSection />
        <FeaturedProjectsSection />
        <RoleShowcaseSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
