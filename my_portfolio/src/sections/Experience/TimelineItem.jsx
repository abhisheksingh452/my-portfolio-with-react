import GlassCard from "../../components/GlassCard";

const TimelineItem = ({ year, title, company }) => {
  return (
    <GlassCard
      className="
        w-full
        max-w-lg
        p-4
        transition-all
        duration-500
        hover:border-[#D4A373]/40
      "
    >
      <p className="text-xs uppercase tracking-[0.3em] text-[#D4A373]">
        {year}
      </p>

      <h3 className="mt-2 text-lg font-semibold text-white">
        {title}
      </h3>

      <p className="mt-1 text-sm text-zinc-400">
        {company}
      </p>
    </GlassCard>
  );
};

export default TimelineItem;