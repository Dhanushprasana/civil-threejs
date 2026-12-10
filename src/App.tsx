import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectShowcase } from './components/sections/ProjectShowcase';
import { ConstructionJourney } from './components/sections/ConstructionJourney';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';

const BuildingExplorer = lazy(() =>
  import('./components/sections/BuildingExplorer').then((m) => ({
    default: m.BuildingExplorer,
  }))
);

const BlueprintToReality = lazy(() =>
  import('./components/sections/BlueprintToReality').then((m) => ({
    default: m.BlueprintToReality,
  }))
);

const SectionFallback: React.FC<{ label: string }> = ({ label }) => (
  <div className="py-24 text-center font-mono text-xs uppercase tracking-widest text-charcoal-600">
    Loading {label}...
  </div>
);

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-charcoal-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProjectShowcase />
        <Suspense fallback={<SectionFallback label="3D Building Explorer" />}>
          <BuildingExplorer />
        </Suspense>
        <Suspense fallback={<SectionFallback label="Blueprint to Reality" />}>
          <BlueprintToReality />
        </Suspense>
        <ConstructionJourney />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
