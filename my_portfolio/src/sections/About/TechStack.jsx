import GlassCard from "../../components/GlassCard";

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
  return (
    <GlassCard className="p-10">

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
              hover:border-[#D4A373]/30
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