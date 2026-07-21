import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import Button from "../../components/Button";
import portfolio from "../../data/portfolio";
import { heroTimeline } from "../../animations";

const HeroContent = () => {
  const container = useRef(null);

  const greeting = useRef(null);
  const title = useRef(null);
  const role = useRef(null);
  const description = useRef(null);
  const buttons = useRef(null);
  const stats = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      heroTimeline([
        greeting.current,
        title.current,
        role.current,
        description.current,
        buttons.current,
        stats.current,
      ]);
    }, container);

    return () => ctx.revert();
  }, []);

  // Smooth Scroll to Projects
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div
      ref={container}
      className="relative z-10 flex flex-col justify-center"
    >
      {/* Availability Badge */}

      <div className="mb-6 flex items-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>

          <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400"></span>
        </span>

        <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-zinc-300 backdrop-blur-xl">
          Available for Internships
        </span>
      </div>

      {/* Greeting */}

      <p
        ref={greeting}
        className="mb-4 text-lg text-zinc-400"
      >
        Hello, I'm
      </p>

      {/* Name */}

      <h1
        ref={title}
        className="text-5xl font-bold leading-none text-white sm:text-6xl lg:text-7xl"
      >
        {portfolio.name.split(" ")[0]}

        <span className="block bg-gradient-to-r from-[#FFE4C7] via-[#D4A373] to-[#A56A43] bg-clip-text text-transparent">
          {portfolio.name.split(" ")[1]}
        </span>
      </h1>

      {/* Role */}

      <h2
        ref={role}
        className="mt-8 text-2xl font-medium text-zinc-300"
      >
        {portfolio.role}
      </h2>

      {/* Description */}

      <p
        ref={description}
        className="mt-6 max-w-xl text-lg leading-8 text-zinc-400"
      >
        {portfolio.description}
      </p>

      {/* Buttons */}

      <div
        ref={buttons}
        className="mt-10 flex flex-wrap gap-4"
      >
        <Button onClick={scrollToProjects}>
          View Projects
        </Button>

        <Button
          as="a"
          href="/resume/Abhishek_Singh_Resume.pdf"
          download
          variant="secondary"
        >
          Download Resume
        </Button>
      </div>

      {/* Stats */}

      <div
        ref={stats}
        className="mt-14 flex flex-wrap gap-10"
      >
        <div>
          <h3 className="text-3xl font-bold text-white">
            15+
          </h3>

          <p className="mt-2 text-zinc-500">
            Projects
          </p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white">
            React
          </h3>

          <p className="mt-2 text-zinc-500">
            Frontend
          </p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white">
            AI
          </h3>

          <p className="mt-2 text-zinc-500">
            Enthusiast
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;