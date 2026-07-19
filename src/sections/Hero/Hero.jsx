import { useEffect, useRef } from "react";
import gsap from "gsap";

import Container from "../../components/Container";
import BackgroundGrid from "./BackgroundGrid";
import FloatingBlobs from "./FloatingBlobs";
import HeroContent from "./HeroContent";
import LiquidPanel from "./LiquidPanel";
import Navbar from "../Navbar/Navbar";

const Hero = () => {
  const heroRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Hero Fade In
    tl.fromTo(
      heroRef.current,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
      }
    );

    // Background Glow
    tl.fromTo(
      glowRef.current,
      {
        opacity: 0,
        scale: 0.7,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1.8,
        ease: "power3.out",
      },
      "-=0.5"
    );
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[#09090B]"
    >
      {/* Navbar */}
      <Navbar />

      {/* Background */}
      <BackgroundGrid />

      {/* Remove if you don't want the old bubbles */}
      {/* <FloatingBlobs /> */}

      {/* Main Glow */}
      <div
        ref={glowRef}
        className="
          absolute
          right-0
          top-1/2
          h-[700px]
          w-[700px]
          -translate-y-1/2
          rounded-full
          bg-[#D4A373]/10
          blur-[180px]
          pointer-events-none
        "
      />

      <Container>
        <div
          className="
            relative
            grid
            min-h-screen
            items-center
            gap-20
            pt-28
            lg:grid-cols-[1.05fr_.95fr]
          "
        >
          {/* Left */}
          <HeroContent />

          {/* Right */}
          <div
            className="
              relative
              flex
              items-center
              justify-center
              min-h-[700px]
            "
          >
            <LiquidPanel />
          </div>
        </div>
      </Container>

      {/* Bottom Fade Transition */}
      <div
        className="
          absolute
          bottom-0
          left-0
          w-full
          h-48
          bg-gradient-to-b
          from-transparent
          via-[#09090B]/40
          to-[#09090B]
          pointer-events-none
          z-30
        "
      />
    </section>
  );
};

export default Hero;