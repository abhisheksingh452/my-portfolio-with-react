import { useState } from "react";

import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Experience from "./sections/Experience/Experience";
import TechStack from "./sections/TechStack/TechStack";
import Contact from "./sections/Contact/Contact";
import Certifications from "./sections/Certifications/Certifications";
import Navbar from "./sections/Navbar/Navbar";
import Footer from "./sections/Footer/Footer";

import SmoothScroll from "./components/SmoothScroll";
import Intro from "./components/Intro/Intro";
import AnimatedParticles from "./components/Background/AnimatedParticles";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  // Show only Intro first
  if (showIntro) {
    return (
      <Intro
        onComplete={() => setShowIntro(false)}
      />
    );
  }

  return (
    <SmoothScroll>
      <main className="relative overflow-x-hidden bg-[#09090B] text-white">
        {/* Navbar */}
        <Navbar />

        {/* Hero */}
        <Hero />

        {/* Remaining Sections */}
        <div className="relative overflow-hidden">
          <AnimatedParticles />

          <TechStack />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Contact />
          <Footer />
        </div>
      </main>
    </SmoothScroll>
  );
}

export default App;