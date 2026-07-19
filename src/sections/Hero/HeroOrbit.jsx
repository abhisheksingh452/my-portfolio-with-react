import { useEffect, useRef } from "react";
import gsap from "gsap";

const HeroOrbit = () => {
  const orbit1 = useRef(null);
  const orbit2 = useRef(null);

  useEffect(() => {
    // Outer Ring
    gsap.to(orbit1.current, {
      rotation: 360,
      duration: 28,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });

    // Inner Ring
    gsap.to(orbit2.current, {
      rotation: -360,
      duration: 18,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

      {/* Outer Orbit */}
      <div
        ref={orbit1}
        className="
          absolute
          h-[610px]
          w-[610px]
          rounded-full
          border
          border-white/10
        "
      >
        {/* Gold Crystal */}
        <div
          className="
            absolute
            -top-3
            left-1/2
            h-6
            w-6
            -translate-x-1/2
            rounded-full
            bg-[#D4A373]
            shadow-[0_0_25px_rgba(212,163,115,.8)]
          "
        />

        {/* Glass Crystal */}
        <div
          className="
            absolute
            bottom-12
            -left-2
            h-5
            w-5
            rounded-full
            border
            border-white/20
            bg-white/10
            backdrop-blur-xl
          "
        />

        {/* Small Gold */}
        <div
          className="
            absolute
            right-16
            top-24
            h-4
            w-4
            rounded-full
            bg-[#D4A373]/70
          "
        />
      </div>

      {/* Inner Orbit */}
      <div
        ref={orbit2}
        className="
          absolute
          h-[500px]
          w-[500px]
          rounded-full
          border
          border-[#D4A373]/15
        "
      >
        <div
          className="
            absolute
            left-10
            top-1/2
            h-4
            w-4
            -translate-y-1/2
            rounded-full
            bg-white/20
            backdrop-blur-xl
          "
        />

        <div
          className="
            absolute
            right-10
            top-20
            h-5
            w-5
            rounded-full
            bg-[#D4A373]/40
            shadow-[0_0_20px_rgba(212,163,115,.5)]
          "
        />
      </div>
    </div>
  );
};

export default HeroOrbit;