import React from 'react';
import HeroSection from './components/HeroSection';
import MetricsBar from './components/MetricsBar';
import ProjectRoadmap from './components/ProjectRoadmap';
import SkillsGrid from './components/SkillsGrid';
import FooterConnect from './components/FooterConnect';

function App() {
  return (
    <div className="portfolio-app">
      <HeroSection />
      <MetricsBar />
      <ProjectRoadmap />
      <SkillsGrid />
      <FooterConnect />
    </div>
  );
}

export default App;
