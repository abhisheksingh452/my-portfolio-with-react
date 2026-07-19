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
import Loader from "./components/Loader/Loader";
// import Aurora from "./components/Background/Aurora";

function App() {
  const [loading, setLoading] = useState(true);

  // Show only the loader first
  if (loading) {
    return (
      <Loader
        onComplete={() => setLoading(false)}
      />
    );
  }

  // Render portfolio after loader completes
  return (
    <>
      {/* Animated Background */}
      {/* <Aurora /> */}

      <SmoothScroll>
        <main className="relative overflow-x-hidden bg-[#09090B] text-white">

          <Navbar />

          <Hero />

          <TechStack />

          <About />

          <Skills />

          <Projects />

          <Experience />

          <Certifications />

          <Contact />

          <Footer />

        </main>
      </SmoothScroll>
    </>
  );
}

export default App;