import { useEffect, useRef } from "react";
import gsap from "gsap";

const HeroParticles = () => {
  const particlesRef = useRef([]);

  useEffect(() => {
    particlesRef.current.forEach((particle, index) => {
      if (!particle) return;

      gsap.to(particle, {
        y: `random(-25,25)`,
        x: `random(-20,20)`,
        duration: gsap.utils.random(4, 7),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.15,
      });

      gsap.to(particle, {
        opacity: gsap.utils.random(0.3, 1),
        scale: gsap.utils.random(0.8, 1.4),
        duration: gsap.utils.random(2, 4),
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    });
  }, []);

  const particles = [
    { top: "8%", left: "28%", size: 10, color: "bg-[#D4A373]/70" },
    { top: "18%", left: "75%", size: 8, color: "bg-white/50" },
    { top: "32%", left: "18%", size: 6, color: "bg-[#D4A373]/50" },
    { top: "42%", left: "86%", size: 12, color: "bg-white/30" },
    { top: "56%", left: "12%", size: 9, color: "bg-[#D4A373]/60" },
    { top: "68%", left: "82%", size: 7, color: "bg-white/40" },
    { top: "80%", left: "24%", size: 11, color: "bg-[#D4A373]/40" },
    { top: "88%", left: "72%", size: 9, color: "bg-white/35" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle, index) => (
        <div
          key={index}
          ref={(el) => (particlesRef.current[index] = el)}
          className={`absolute rounded-full ${particle.color}`}
          style={{
            top: particle.top,
            left: particle.left,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            filter: "blur(1px)",
            boxShadow: "0 0 18px rgba(212,163,115,.35)",
          }}
        />
      ))}
    </div>
  );
};

export default HeroParticles;