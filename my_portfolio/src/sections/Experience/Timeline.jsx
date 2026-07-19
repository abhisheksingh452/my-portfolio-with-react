import TimelineItem from "./TimelineItem";

const experiences = [
  {
    year: "2026",
    title: "AI Research Assistant",
    company: "LangChain • FastAPI • OpenAI",
  },
  {
    year: "2026",
    title: "Full Stack Development",
    company: "React • Node • MongoDB",
  },
  {
    year: "2025",
    title: "Machine Learning",
    company: "TensorFlow • Python",
  },
  {
    year: "2024",
    title: "Started Programming",
    company: "C++ • Java",
  },
];

const Timeline = () => {
  return (
    <div className="relative mt-16 max-w-3xl">

      {/* Vertical Line */}
      <div className="absolute left-5 top-0 h-full w-[2px] bg-white/10"></div>

      <div className="space-y-6">

        {experiences.map((item, index) => (
          <div key={index} className="relative flex items-start gap-6">

            {/* Dot */}
            <div className="mt-5 h-4 w-4 rounded-full bg-[#D4A373] ring-4 ring-[#09090B] z-10"></div>

            {/* Card */}
            <TimelineItem {...item} />

          </div>
        ))}

      </div>
    </div>
  );
};

export default Timeline;