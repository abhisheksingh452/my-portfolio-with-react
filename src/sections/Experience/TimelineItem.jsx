import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlassCard from "../../components/GlassCard";

gsap.registerPlugin(ScrollTrigger);

const TimelineItem = ({
  year,
  title,
  company,
  description,
}) => {
  const cardRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const dot = dotRef.current;

    if (!card || !dot) return;

    const enter = () => {
      gsap.to(card, {
        y: -8,
        scale: 1.02,
        duration: 0.35,
        ease: "power3.out",
      });

      gsap.to(dot, {
        scale: 1.4,
        boxShadow: "0 0 25px rgba(212,163,115,.8)",
        duration: 0.35,
        ease: "back.out(2)",
      });
    };

    const leave = () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
      });

      gsap.to(dot, {
        scale: 1,
        boxShadow: "0 0 15px rgba(212,163,115,.3)",
        duration: 0.35,
        ease: "power3.out",
      });
    };

    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);

    gsap.fromTo(
      card,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      dot,
      {
        scale: 0,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.45,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div className="timeline-item relative pl-14 pb-7">

      {/* Timeline Dot */}

      <div className="absolute left-0 top-5 z-20">

        <div
          ref={dotRef}
          className="
            flex
            h-5
            w-5
            items-center
            justify-center
            rounded-full
            border
            border-[#D4A373]/40
            bg-[#09090B]
            shadow-[0_0_15px_rgba(212,163,115,.3)]
          "
        >
          <div className="h-2.5 w-2.5 rounded-full bg-[#D4A373]" />
        </div>

      </div>

      {/* Card */}

      <GlassCard
        ref={cardRef}
        className="
          ml-4
          w-full
          max-w-[520px]
          overflow-hidden
          border-white/10
        "
      >
        <div className="relative p-5">

          {/* Glow */}

          <div
            className="
              absolute
              -right-12
              -top-12
              h-28
              w-28
              rounded-full
              bg-[#D4A373]/10
              blur-[70px]
            "
          />

          {/* Year */}

          <span
            className="
              inline-flex
              rounded-full
              border
              border-[#D4A373]/30
              bg-[#D4A373]/10
              px-3
              py-1
              text-xs
              font-semibold
              text-[#D4A373]
            "
          >
            {year}
          </span>

          {/* Title */}

          <h3 className="mt-4 text-2xl font-bold text-white">
            {title}
          </h3>

          {/* Company */}

          <p className="mt-2 text-base font-medium text-[#D4A373]">
            {company}
          </p>

          <div className="my-4 h-px bg-white/10" />

          {/* Description */}

          <p className="text-[15px] leading-7 text-zinc-400">
            {description}
          </p>

        </div>
      </GlassCard>

    </div>
  );
};

export default TimelineItem;