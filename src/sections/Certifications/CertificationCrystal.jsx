import { useEffect, useRef } from "react";
import gsap from "gsap";

const CertificationCrystal = () => {
  const crystalRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  useEffect(() => {
    // Floating animation
    gsap.to(crystalRef.current, {
      y: -14,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Outer Ring
    gsap.to(ring1Ref.current, {
      rotation: 360,
      duration: 18,
      repeat: -1,
      ease: "none",
      transformOrigin: "50% 50%",
    });

    // Inner Ring
    gsap.to(ring2Ref.current, {
      rotation: -360,
      duration: 24,
      repeat: -1,
      ease: "none",
      transformOrigin: "50% 50%",
    });

    // Crystal Pulse
    gsap.to(".crystal-core", {
      scale: 1.08,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div
      ref={crystalRef}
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
      {/* Glow */}

      <div
        className="
          absolute
          h-64
          w-64
          rounded-full
          bg-[#D4A373]/10
          blur-[120px]
        "
      />

      {/* Outer Ring */}

      <div
        ref={ring1Ref}
        className="
          absolute
          h-56
          w-56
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
          h-42
          w-42
          rounded-full
          border
          border-white/10
        "
      />

      {/* Crystal */}

      <div
        className="
          crystal-core
          relative
          flex
          h-24
          w-24
          items-center
          justify-center
          rounded-[28px]
          rotate-45
          border
          border-white/20
          bg-white/10
          backdrop-blur-3xl
          shadow-[0_0_60px_rgba(212,163,115,.25)]
        "
      >
        <div
          className="
            h-10
            w-10
            -rotate-45
            rounded-full
            bg-[#D4A373]
            shadow-[0_0_35px_rgba(212,163,115,.8)]
          "
        />
      </div>

      {/* Floating Particles */}

      <div
        className="
          absolute
          -left-7
          top-10
          h-3
          w-3
          rounded-full
          bg-[#D4A373]/70
        "
      />

      <div
        className="
          absolute
          right-3
          top-0
          h-2.5
          w-2.5
          rounded-full
          bg-white/70
        "
      />

      <div
        className="
          absolute
          -right-7
          bottom-10
          h-4
          w-4
          rounded-full
          bg-[#D4A373]/40
        "
      />

      <div
        className="
          absolute
          left-10
          -bottom-2
          h-2
          w-2
          rounded-full
          bg-white/60
        "
      />

      {/* Text */}

      <div className="mt-14 text-center">

        <h3 className="text-4xl font-bold text-white">
          20+
        </h3>

        <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#D4A373]">
          CERTIFICATES
        </p>

        <p className="mt-3 max-w-[180px] text-sm leading-6 text-zinc-400">
          Continuous learning through cloud, AI and full stack technologies.
        </p>

      </div>
    </div>
  );
};

export default CertificationCrystal;