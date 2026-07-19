import GlassCard from "../../components/GlassCard";

const SkillCategory = ({ title, skills }) => {
  return (
    <GlassCard className="p-8 h-full">
      <h3 className="text-2xl font-bold text-white">{title}</h3>

      <div className="mt-6 flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="
              rounded-full
              border border-white/10
              bg-white/5
              px-4
              py-2
              text-sm
              text-zinc-300
              transition-all
              duration-300
              hover:bg-[#D4A373]/10
              hover:border-[#D4A373]/40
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

export default SkillCategory;