import "./techstack.css";

const techs = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Python",
  "TensorFlow",
  "LangChain",
  "OpenAI",
  "Tailwind CSS",
  "GSAP",
  "Git",
];

const items = [...techs, ...techs];

const TechStack = () => {
  return (
    <section className="relative overflow-hidden py-10 bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#D4A373]">
            Tech Stack
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            Technologies I Love Building With
          </h2>
        </div>

        <div className="marquee">
          <div className="marquee-track">
            {items.map((tech, index) => (
              <div key={index} className="tech-pill">
                {tech}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TechStack;