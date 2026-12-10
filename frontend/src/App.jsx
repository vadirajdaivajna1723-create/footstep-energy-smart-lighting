import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import LiveDemoDashboard from './components/LiveDemoDashboard';
import HowItWorksSection from './components/HowItWorksSection';
import ComponentsSection from './components/ComponentsSection';
import ObjectivesImpactSection from './components/ObjectivesImpactSection';
import AboutFutureScopeSection from './components/AboutFutureScopeSection';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <HeroSection />
        <LiveDemoDashboard />
        <HowItWorksSection />
        <ComponentsSection />
        <ObjectivesImpactSection />
        <AboutFutureScopeSection />
      </main>
    </div>
  );
}
