import { useEffect, useRef } from "react";
import crystalAnimation from "../../animations/crystalAnimation";

const ExperienceCrystal = () => {
  const crystalRef = useRef(null);

  useEffect(() => {
    crystalAnimation(crystalRef.current);
  }, []);

  return (
    <div
      ref={crystalRef}
      className="relative flex h-[520px] items-center justify-center"
    >
      {/* Big Glow */}

      <div
        className="
          absolute
          h-[320px]
          w-[320px]
          rounded-full
          bg-[#D4A373]/20
          blur-[120px]
        "
      />

      {/* Crystal */}

      <div
        className="
          crystal
          relative
          h-44
          w-44
          rotate-45
          rounded-[38px]
          border
          border-white/10
          bg-white/10
          backdrop-blur-3xl
          shadow-[0_20px_80px_rgba(212,163,115,.18)]
        "
      >
        {/* Inner Glow */}

        <div
          className="
            absolute
            inset-5
            rounded-[28px]
            border
            border-white/10
          "
        />

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-16
            w-16
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#D4A373]
            blur-xl
          "
        />
      </div>

      {/* Orb 1 */}

      <div className="orb absolute left-10 top-20">
        <div
          className="
            h-12
            w-12
            rounded-full
            border
            border-white/10
            bg-white/10
            backdrop-blur-xl
          "
        />
      </div>

      {/* Orb 2 */}

      <div className="orb absolute right-12 top-16">
        <div
          className="
            h-8
            w-8
            rounded-full
            border
            border-white/10
            bg-white/10
            backdrop-blur-xl
          "
        />
      </div>

      {/* Orb 3 */}

      <div className="orb absolute bottom-24 left-20">
        <div
          className="
            h-16
            w-16
            rounded-full
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
          "
        />
      </div>

      {/* Text */}

      <div className="absolute bottom-0 text-center">
        <h3 className="text-5xl font-bold text-white">3+</h3>

        <p className="mt-3 text-zinc-400 leading-7">
          Years building
          <br />
          AI & Full Stack
          <br />
          Applications
        </p>
      </div>
    </div>
  );
};
export default ExperienceCrystal;