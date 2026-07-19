import { useEffect, useRef } from "react";
import gsap from "gsap";
import profile from "../../assets/profile.png";

const HeroCrystal = () => {
  const crystalRef = useRef(null);
  const photoRef = useRef(null);
  const shineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay: 0.9,
      });

      // Crystal Entrance
      tl.fromTo(
        crystalRef.current,
        {
          opacity: 0,
          scale: 0.72,
          y: 80,
          rotate: 4,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotate: 0,
          duration: 1.8,
          ease: "expo.out",
        }
      );

      // Photo
      tl.fromTo(
        photoRef.current,
        {
          opacity: 0,
          scale: 1.08,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
        },
        "-=1.2"
      );

      // Shine Sweep
      gsap.fromTo(
        shineRef.current,
        {
          x: "-180%",
          opacity: 0,
        },
        {
          x: "220%",
          opacity: 0.35,
          duration: 1.8,
          delay: 2.3,
          ease: "power2.inOut",
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={crystalRef}
      className="relative flex h-[700px] w-[580px] items-center justify-center z-20"
    >
      {/* Golden Glow */}

      <div
        className="
          absolute
          h-[720px]
          w-[720px]
          rounded-full
          bg-[#D4A373]/20
          blur-[160px]
        "
      />

      {/* Crystal */}

      <div
        className="
          relative
          h-[640px]
          w-[520px]
          overflow-hidden
          border
          border-white/15
          bg-white/[0.06]
          backdrop-blur-[32px]
          shadow-[0_40px_130px_rgba(0,0,0,.45)]
        "
        style={{
          borderRadius:
            "42% 58% 47% 53% / 39% 38% 62% 61%",
        }}
      >
        {/* Top Reflection */}

        <div
          className="
            absolute
            left-10
            top-5
            h-72
            w-24
            rotate-[20deg]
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
            right-12
            h-36
            w-36
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        {/* Inner Border */}

        <div
          className="absolute inset-3 border border-white/10"
          style={{
            borderRadius:
              "42% 58% 47% 53% / 39% 38% 62% 61%",
          }}
        />

        {/* Image */}

        <div
          className="
            absolute
            inset-0
            flex
            items-end
            justify-center
            overflow-hidden
          "
        >
          <img
            ref={photoRef}
            src={profile}
            alt="Profile"
            className="
              h-[132%]
              max-w-none
              object-contain
              scale-[1.25]
              translate-y-16
              drop-shadow-[0_30px_70px_rgba(0,0,0,.45)]
              pointer-events-none
              select-none
            "
          />
        </div>

        {/* Glass Overlay */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-white/10
            via-transparent
            to-[#D4A373]/10
          "
        />

        {/* Shine Effect */}

        <div
          ref={shineRef}
          className="
            absolute
            top-0
            -left-40
            h-full
            w-28
            rotate-[18deg]
            bg-gradient-to-r
            from-transparent
            via-white/35
            to-transparent
            blur-xl
            pointer-events-none
          "
        />
      </div>
    </div>
  );
};

export default HeroCrystal;