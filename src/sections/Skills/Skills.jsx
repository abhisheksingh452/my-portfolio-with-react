import SkillCategory from "./SkillCategory";
import useStaggerReveal from "../../hooks/useStaggerReveal";

const skillData = [
  {
    title: "Frontend",
    skills: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "GSAP",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Firebase",
    ],
  },
  {
    title: "Programming",
    skills: [
      "C++",
      "Java",
      "Python",
      "SQL",
    ],
  },
  {
    title: "AI / ML",
    skills: [
      "OpenAI API",
      "LangChain",
      "Prompt Engineering",
      "TensorFlow",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
    ],
  },
];

const Skills = () => {
  const staggerRef = useStaggerReveal();

  return (
    <section
      id="skills"
      className="py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <div className="mb-20">

          <p className="text-sm uppercase tracking-[0.3em] text-[#D4A373]">
            Skills
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            The stack behind
            <br />
            every project.
          </h2>

        </div>

        {/* Skill Cards */}

        <div
          ref={staggerRef}
          className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {skillData.map((category) => (
            <div
              key={category.title}
              className="stagger-item"
            >
              <SkillCategory
                title={category.title}
                skills={category.skills}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;