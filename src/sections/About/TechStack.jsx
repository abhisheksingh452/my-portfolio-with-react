import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlassCard from "../../components/GlassCard";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "GSAP",
  "Node.js",
  "Express",
  "MongoDB",
  "Firebase",
  "Git",
  "GitHub",
  "Python",
  "AI",
];

const TechStack = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const badges = card.querySelectorAll(".skill-badge");

    // Card Reveal
    gsap.fromTo(
      card,
      {
        x: 80,
        opacity: 0,
        scale: 0.96,
      },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          once: true,
        },
      }
    );

    // Badges Animation
    gsap.fromTo(
      badges,
      {
        opacity: 0,
        y: 20,
        scale: 0.8,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.07,
        ease: "back.out(1.8)",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          once: true,
        },
      }
    );

    // Mouse Tilt
    const move = (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = ((x / rect.width) - 0.5) * 8;
      const rotateX = -((y / rect.height) - 0.5) * 8;

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 1000,
      });
    };

    const leave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    card.addEventListener("mousemove", move);
    card.addEventListener("mouseleave", leave);

    return () => {
      card.removeEventListener("mousemove", move);
      card.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <GlassCard
      ref={cardRef}
      className="relative overflow-hidden p-10"
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -left-20
          -bottom-20
          h-56
          w-56
          rounded-full
          bg-[#D4A373]/10
          blur-[100px]
        "
      />

      <p className="text-sm uppercase tracking-[0.3em] text-[#D4A373]">
        Tech Stack
      </p>

      <h3 className="mt-4 text-3xl font-bold text-white">
        Technologies
        <br />
        I Work With
      </h3>

      <div className="mt-10 flex flex-wrap gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="
              skill-badge
              rounded-full
              border
              border-white/10
              bg-white/5
              px-5
              py-3
              text-sm
              text-zinc-300
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#D4A373]/40
              hover:bg-[#D4A373]/10
              hover:text-white
            "
          >
            {skill}
          </span>
        ))}
      </div>
    </GlassCard>
  );
};

export default TechStack;