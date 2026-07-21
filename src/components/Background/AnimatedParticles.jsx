import { useEffect, useRef } from "react";
import gsap from "gsap";

const PARTICLE_COUNT =
  window.innerWidth < 768
    ? 80
    : window.innerWidth < 1024
    ? 140
    : window.innerWidth < 1440
    ? 220
    : 280;

const AnimatedParticles = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const particles =
      containerRef.current.querySelectorAll(".particle");

    particles.forEach((particle) => {
      gsap.set(particle, {
        x: gsap.utils.random(-50, 50),
        y: gsap.utils.random(-50, 50),
        scale: gsap.utils.random(0.6, 1.4),
      });

      gsap.to(particle, {
        x: `+=${gsap.utils.random(-220, 220)}`,
        y: `+=${gsap.utils.random(-260, 260)}`,
        opacity: gsap.utils.random(0.15, 0.75),
        scale: gsap.utils.random(0.8, 1.6),
        duration: gsap.utils.random(12, 24),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: gsap.utils.random(0, 8),
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="
        absolute
        inset-0
        overflow-hidden
        pointer-events-none
        z-0
      "
    >
      {[...Array(PARTICLE_COUNT)].map((_, i) => {
        const size = Math.random() * 2 + 1;
        const gold = Math.random() < 0.12;

        return (
          <span
            key={i}
            className="particle absolute rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.6 + 0.15,
              background: gold
                ? "#D4A373"
                : "rgba(255,255,255,.9)",
              filter: `blur(${Math.random() * 1.8}px)`,
              boxShadow: gold
                ? "0 0 18px rgba(212,163,115,.45)"
                : "0 0 12px rgba(255,255,255,.20)",
            }}
          />
        );
      })}
    </div>
  );
};

export default AnimatedParticles;