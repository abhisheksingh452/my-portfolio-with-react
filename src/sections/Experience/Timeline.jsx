import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import TimelineItem from "./TimelineItem";
import useStaggerReveal from "../../hooks/useStaggerReveal";

gsap.registerPlugin(ScrollTrigger);

const data = [
  {
    year: "2023",
    title: "Started Programming",
    company: "C++ & DSA",
    description:
      "Began my software development journey by learning programming fundamentals, problem solving and data structures.",
  },
  {
    year: "2024",
    title: "Frontend Development",
    company: "React & Tailwind",
    description:
      "Built responsive web applications using React, Tailwind CSS and modern frontend technologies.",
  },
  {
    year: "2025",
    title: "AI & Full Stack",
    company: "Node • Express • MongoDB",
    description:
      "Started building AI-powered full stack applications using OpenAI APIs, LangChain and cloud services.",
  },
  {
    year: "2026",
    title: "Current Focus",
    company: "AI Engineer",
    description:
      "Developing production-ready AI applications, automation tools and real-world products for internships and placements.",
  },
];

export default function Timeline() {
  const revealRef = useStaggerReveal(".timeline-item");

  const progressRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      progressRef.current,
      {
        scaleY: 0,
        transformOrigin: "top",
      },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: revealRef.current,
          start: "top 75%",
          end: "bottom 80%",
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <div
      ref={revealRef}
      className="relative w-full max-w-[560px]"
    >
      {/* Base Line */}

      <div
        className="
          absolute
          left-[14px]
          top-0
          h-full
          w-[2px]
          bg-white/10
        "
      />

      {/* Animated Line */}

      <div
        ref={progressRef}
        className="
          absolute
          left-[14px]
          top-0
          h-full
          w-[2px]
          origin-top
          bg-gradient-to-b
          from-[#D4A373]
          via-[#D4A373]
          to-transparent
        "
      />

      {data.map((item) => (
        <TimelineItem
          key={item.year}
          {...item}
        />
      ))}
    </div>
  );
}