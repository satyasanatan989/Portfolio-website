import React, { useState } from 'react';
import LoadingScreen from './components/common/LoadingScreen';
import CustomCursor from './components/common/CustomCursor';
import Navbar from './components/common/Navbar';
import FoodTechBackground3D from './components/3d/FoodTechBackground3D';
import HeroSection from './components/hero/HeroSection';
import AboutSection from './components/about/AboutSection';
import ExperienceTimeline from './components/experience/ExperienceTimeline';
import FoodSafetyCommandCenter from './components/command-center/FoodSafetyCommandCenter';
import QCToolsInteractive from './components/qc-tools/QCToolsInteractive';
import AIDataSection from './components/ai-data/AIDataSection';
import SkillsConstellation from './components/skills/SkillsConstellation';
import ProjectsShowcase from './components/projects/ProjectsShowcase';
import EducationSection from './components/education/EducationSection';
import CertificationsWall from './components/certifications/CertificationsWall';
import InspirationSection from './components/inspiration/InspirationSection';
import CareerDirection from './components/career/CareerDirection';
import ContactSection from './components/contact/ContactSection';
import Footer from './components/footer/Footer';
import { useAudioAmbiance } from './hooks/useAudioAmbiance';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { isPlaying, toggleSound } = useAudioAmbiance();

  return (
    <div className="min-h-screen bg-[#040711] text-gray-100 relative selection:bg-cyan-500 selection:text-black">
      {/* Custom Glowing Cursor (Desktop Only) */}
      <CustomCursor />

      {/* Ambient 3D Food Tech Molecular Background Canvas */}
      <FoodTechBackground3D />

      {/* Cinematic Loading Screen */}
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          {/* Translucent Navigation Header */}
          <Navbar isPlayingAudio={isPlaying} onToggleAudio={toggleSound} />

          {/* Main Portfolio Sections */}
          <main className="relative z-10 space-y-0">
            <HeroSection />
            <AboutSection />
            <ExperienceTimeline />
            <FoodSafetyCommandCenter />
            <QCToolsInteractive />
            <AIDataSection />
            <SkillsConstellation />
            <ProjectsShowcase />
            <EducationSection />
            <CertificationsWall />
            <InspirationSection />
            <CareerDirection />
            <ContactSection />
          </main>

          {/* Footer */}
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
