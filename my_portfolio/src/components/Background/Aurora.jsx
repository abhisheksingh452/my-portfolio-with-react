import { useEffect, useRef } from "react";
import gsap from "gsap";

const Aurora = () => {
  const aurora1 = useRef(null);
  const aurora2 = useRef(null);
  const aurora3 = useRef(null);

  useEffect(() => {
    gsap.to(aurora1.current, {
      x: 120,
      y: 60,
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(aurora2.current, {
      x: -100,
      y: -70,
      duration: 15,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(aurora3.current, {
      x: 80,
      y: -100,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

      {/* Gold Glow */}

      <div
        ref={aurora1}
        className="
          absolute
          -left-52
          -top-44
          h-[600px]
          w-[600px]
          rounded-full
          bg-[#D4A373]/10
          blur-[170px]
        "
      />

      {/* Blue Glow */}

      <div
        ref={aurora2}
        className="
          absolute
          -right-52
          top-1/4
          h-[550px]
          w-[550px]
          rounded-full
          bg-blue-500/10
          blur-[180px]
        "
      />

      {/* Purple Glow */}

      <div
        ref={aurora3}
        className="
          absolute
          bottom-[-250px]
          left-1/2
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          bg-violet-500/10
          blur-[190px]
        "
      />

    </div>
  );
};

export default Aurora;