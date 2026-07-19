import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import AboutCard from "./AboutCard";
import TechStack from "./TechStack";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const headingRef = useRef(null);

  useEffect(() => {
    const heading = headingRef.current;

    gsap.fromTo(
      heading.children,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heading,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden py-32"
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          left-[-180px]
          top-20
          h-[380px]
          w-[380px]
          rounded-full
          bg-[#D4A373]/5
          blur-[130px]
        "
      />

      <div
        className="
          absolute
          right-[-180px]
          bottom-10
          h-[380px]
          w-[380px]
          rounded-full
          bg-[#D4A373]/5
          blur-[130px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <div
          ref={headingRef}
          className="mb-20 text-center"
        >
          <p className="text-sm uppercase tracking-[0.35em] text-[#D4A373]">
            About Me
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white lg:text-6xl">
            Building experiences,
            <br />
            not just websites.
          </h2>
        </div>

        {/* Cards */}

        <div className="grid gap-8 lg:grid-cols-2">
          <AboutCard />
          <TechStack />
        </div>

      </div>
    </section>
  );
};

export default About;