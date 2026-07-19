import { useRef } from "react";
import gsap from "gsap";

const CertificateCard = ({
  icon,
  title,
  issuer,
  year,
  link,
}) => {
  const cardRef = useRef(null);

  const handleEnter = () => {
    gsap.to(cardRef.current, {
      y: -10,
      scale: 1.02,
      duration: 0.35,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      duration: 0.35,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="
        certificate-card
        group
        ml-auto
        w-full
        max-w-[560px]
        overflow-hidden
        rounded-[28px]
        border
        border-white/10
        bg-white/[0.05]
        backdrop-blur-2xl
        shadow-[0_20px_60px_rgba(0,0,0,.25)]
        transition-[border,box-shadow]
        duration-500
        hover:border-[#D4A373]/40
        hover:shadow-[0_25px_70px_rgba(212,163,115,.18)]
      "
    >
      <div className="relative p-6">

        {/* Glow */}

        <div
          className="
            absolute
            -right-12
            -top-12
            h-32
            w-32
            rounded-full
            bg-[#D4A373]/10
            blur-[80px]
          "
        />

        {/* Top */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div
              className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                border
                border-[#D4A373]/20
                bg-[#D4A373]/10
                text-3xl
              "
            >
              {icon}
            </div>

            <div>

              <h3 className="text-xl font-semibold text-white">
                {title}
              </h3>

              <p className="mt-1 text-sm text-zinc-400">
                {issuer}
              </p>

            </div>

          </div>

          <span
            className="
              rounded-full
              border
              border-[#D4A373]/30
              bg-[#D4A373]/10
              px-3
              py-1
              text-xs
              font-medium
              text-[#D4A373]
            "
          >
            {year}
          </span>

        </div>

        <div className="my-5 h-px bg-white/10" />

        <div className="flex justify-end">

          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="
              text-sm
              font-medium
              text-[#D4A373]
              transition-all
              duration-300
              group-hover:translate-x-2
            "
          >
            View Certificate →
          </a>

        </div>

      </div>
    </div>
  );
};

export default CertificateCard;