import { useEffect, useRef } from "react";
import gsap from "gsap";

const Intro = ({ onComplete }) => {
  const container = useRef(null);
  const logo = useRef(null);
  const name = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    // Initial state
    gsap.set([logo.current, name.current], {
      opacity: 0,
      y: 30,
    });

    // Logo
    tl.to(logo.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: "power3.out",
    });

    // Name
    tl.to(
      name.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
      },
      "-=0.2"
    );

    // Wait
    tl.to({}, { duration: 0.25 });

    // Fade everything
    tl.to(container.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut",
    });
  }, []);

  return (
    <div
      ref={container}
      className="
        fixed
        inset-0
        z-[9999]
        flex
        flex-col
        items-center
        justify-center
        bg-[#09090B]
      "
    >
      <h1
        ref={logo}
        className="text-8xl font-bold text-white"
      >
        A
        <span className="text-[#D4A373]">.</span>
      </h1>

      <p
        ref={name}
        className="
          mt-4
          text-xl
          tracking-[0.35em]
          uppercase
          text-zinc-400
        "
      >
        Abhishek Singh
      </p>

      {/* Glow */}

      <div
        className="
          absolute
          h-72
          w-72
          rounded-full
          bg-[#D4A373]/20
          blur-[120px]
        "
      />
    </div>
  );
};

export default Intro;