import GlassCard from "../../components/GlassCard";
import useTilt from "../../hooks/useTilt";

const ProjectCard = ({
  title,
  description,
  tech,
  image,
  github,
  demo,
}) => {
  const tiltRef = useTilt();

  return (
    <GlassCard
      ref={tiltRef}
      className="relative h-[430px] overflow-hidden"
    >
      {/* Mouse Glow */}

      <div
        className="
          mouse-glow
          pointer-events-none
          absolute
          left-0
          top-0
          h-60
          w-60
          rounded-full
          bg-[#D4A373]/15
          blur-[90px]
          opacity-0
          z-0
        "
      />

      {/* Image */}

      <div className="h-[150px] overflow-hidden">

        <img
          src={image}
          alt={title}
          className="
            tilt-image
            h-full
            w-full
            object-cover
          "
        />

      </div>

      {/* Content */}

      <div className="relative z-10 flex h-[280px] flex-col p-5">

        <h3
          className="
            text-xl
            font-semibold
            text-white
            transition-colors
            duration-300
            group-hover:text-[#D4A373]
          "
        >
          {title}
        </h3>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-400">
          {description}
        </p>

        {/* Tech Stack */}

        <div className="mt-4 flex flex-wrap gap-2">

          {tech.map((item) => (
            <span
              key={item}
              className="
                rounded-full
                border
                border-white/10
                bg-white/5
                px-3
                py-1
                text-[11px]
                transition-all
                duration-300
                hover:border-[#D4A373]/40
                hover:bg-[#D4A373]/10
              "
            >
              {item}
            </span>
          ))}

        </div>

        {/* Buttons */}

        <div className="mt-auto flex gap-3">

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="
              rounded-full
              border
              border-white/10
              px-4
              py-2
              text-sm
              transition-all
              duration-300
              hover:border-[#D4A373]
              hover:bg-white/5
            "
          >
            GitHub
          </a>

          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="
              rounded-full
              bg-[#D4A373]
              px-4
              py-2
              text-sm
              font-medium
              text-black
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-[0_0_35px_rgba(212,163,115,.45)]
            "
          >
            Live Demo
          </a>

        </div>

      </div>

    </GlassCard>
  );
};

export default ProjectCard;