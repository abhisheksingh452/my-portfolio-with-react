import { useEffect, useRef } from "react";
import gsap from "gsap";

const ExperienceOrb = () => {
  const orbRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  useEffect(() => {
    gsap.to(orbRef.current, {
      y: -12,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(ring1Ref.current, {
      rotation: 360,
      duration: 18,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });

    gsap.to(ring2Ref.current, {
      rotation: -360,
      duration: 24,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });
  }, []);

  return (
    <div
      ref={orbRef}
      className="
        relative
        flex
        flex-col
        items-center
        justify-center
        pointer-events-none
        select-none
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          h-60
          w-60
          rounded-full
          bg-[#D4A373]/10
          blur-[110px]
        "
      />

      {/* Outer Ring */}

      <div
        ref={ring1Ref}
        className="
          absolute
          h-52
          w-52
          rounded-full
          border
          border-[#D4A373]/20
        "
      />

      {/* Inner Ring */}

      <div
        ref={ring2Ref}
        className="
          absolute
          h-40
          w-40
          rounded-full
          border
          border-white/10
        "
      />

      {/* Center Orb */}

      <div
        className="
          relative
          flex
          h-24
          w-24
          items-center
          justify-center
          rounded-full
          border
          border-white/20
          bg-white/5
          backdrop-blur-3xl
          shadow-[0_0_60px_rgba(212,163,115,.3)]
        "
      >
        <div
          className="
            h-9
            w-9
            rounded-full
            bg-[#D4A373]
            shadow-[0_0_35px_rgba(212,163,115,.8)]
          "
        />
      </div>

      {/* Floating Particles */}

      <div className="absolute -left-6 top-8 h-3 w-3 rounded-full bg-[#D4A373]/60" />
      <div className="absolute right-2 top-0 h-2.5 w-2.5 rounded-full bg-white/60" />
      <div className="absolute -right-6 bottom-8 h-4 w-4 rounded-full bg-[#D4A373]/40" />

      {/* Text */}

      <div className="mt-12 text-center">

        <h3 className="text-4xl font-bold text-white">
          3+
        </h3>

        <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#D4A373]">
          YEARS
        </p>

        <p className="mt-3 max-w-[180px] text-sm leading-6 text-zinc-400">
          Building AI & Full Stack Products
        </p>

      </div>
    </div>
  );
};

export default ExperienceOrb;