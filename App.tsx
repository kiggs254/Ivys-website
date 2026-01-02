import React, { useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Impact from './components/Impact';
import ExperienceTimeline from './components/ExperienceTimeline';
import SkillsViz from './components/SkillsViz';
import CaseStudies from './components/Projects';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';

function App() {
  
  // Basic SEO title update
  useEffect(() => {
    document.title = "Ivy Muchibi | Public Health Researcher";
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Nav />
      <main>
        <Hero />
        <Impact />
        <ExperienceTimeline />
        <SkillsViz />
        <CaseStudies />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;