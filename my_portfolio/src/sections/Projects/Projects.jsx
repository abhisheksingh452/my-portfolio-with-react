import ProjectCard from "./ProjectCard";
import useStaggerReveal from "../../hooks/useStaggerReveal";

const projects = [
  {
    title: "AgriTime",
    description:
      "AI-powered crop monitoring platform using satellite imagery, weather data and machine learning for crop stress prediction.",

    image: "https://placehold.co/800x450/111114/D4A373?text=AgriTime",

    tech: ["React", "Node.js", "MongoDB", "TensorFlow"],

    github: "#",
    demo: "#",
  },

  {
    title: "Auto RTI Filing",
    description:
      "Generate and submit RTI applications automatically using AI-assisted document creation and workflow automation.",

    image: "https://placehold.co/800x450/111114/D4A373?text=Auto+RTI",

    tech: ["React", "Express", "OpenAI"],

    github: "#",
    demo: "#",
  },

  {
    title: "AI Research Assistant",
    description:
      "Multi-agent research assistant capable of collecting, analysing and generating complete AI research reports.",

    image:
      "https://placehold.co/800x450/111114/D4A373?text=Research+Assistant",

    tech: ["FastAPI", "LangChain", "OpenAI"],

    github: "#",
    demo: "#",
  },

  {
    title: "Portfolio",
    description:
      "A premium portfolio built using React, TailwindCSS, GSAP and modern UI animations.",

    image: "https://placehold.co/800x450/111114/D4A373?text=Portfolio",

    tech: ["React", "Tailwind", "GSAP"],

    github: "#",
    demo: "#",
  },
];

const Projects = () => {
  const staggerRef = useStaggerReveal();

  return (
    <section
      id="projects"
      className="py-20 bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-6">

        {/* Heading */}

        <div className="mb-12 text-center">

          <p className="text-sm uppercase tracking-[0.35em] text-[#D4A373]">
            Portfolio
          </p>

          <h2 className="mt-3 text-5xl font-bold text-white">
            Featured Projects
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            AI, Full Stack and Machine Learning projects focused on solving
            real-world problems.
          </p>

        </div>

        {/* Project Cards */}

        <div
          ref={staggerRef}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {projects.map((project) => (
            <div
              key={project.title}
              className="stagger-item"
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;