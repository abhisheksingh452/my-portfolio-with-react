import { useEffect, useRef } from "react";
import gsap from "gsap";

const LiquidPanel = () => {
  const panelRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      panelRef.current,
      {
        x: 120,
        opacity: 0,
        scale: 0.9,
        rotate: 8,
      },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        rotate: 0,
        duration: 1.3,
        delay: 0.8,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <div
      ref={panelRef}
      className="relative w-[320px] h-[430px] sm:w-[360px] sm:h-[470px]"
    >

      {/* ================= Background Glow ================= */}

      <div className="absolute inset-0 scale-110 rounded-[42px] bg-[#D4A373]/15 blur-[90px]" />

      {/* ================= Main Glass ================= */}

      <div
        className="
          relative
          h-full
          w-full
          overflow-hidden
          rounded-[42px]
          border
          border-white/10
          bg-white/[0.05]
          backdrop-blur-[28px]
          shadow-[0_30px_90px_rgba(0,0,0,.45)]
        "
      >

        {/* Top Reflection */}

        <div
          className="
            absolute
            -top-10
            left-10
            h-40
            w-20
            rotate-[22deg]
            rounded-full
            bg-white/20
            blur-2xl
          "
        />

        {/* Bottom Reflection */}

        <div
          className="
            absolute
            bottom-12
            right-8
            h-24
            w-24
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        {/* Inner Border */}

        <div className="absolute inset-4 rounded-[34px] border border-white/10" />

        {/* Center Glow */}

        <div className="absolute inset-0 flex items-center justify-center">

          <div className="relative">

            <div className="absolute inset-0 scale-[2] rounded-full bg-[#D4A373]/25 blur-3xl" />

            <div
              className="
                relative
                h-28
                w-28
                rounded-full
                bg-gradient-to-br
                from-[#FFE4C7]
                via-[#D4A373]
                to-[#A56A43]
              "
            />

          </div>

        </div>

        {/* Top Bubble */}

        <div
          className="
            absolute
            top-8
            right-8
            h-10
            w-10
            rounded-full
            border
            border-white/10
            bg-white/10
            backdrop-blur-xl
          "
        />

        {/* Bottom Bubble */}

        <div
          className="
            absolute
            bottom-10
            left-8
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

    </div>
  );
};

export default LiquidPanel;