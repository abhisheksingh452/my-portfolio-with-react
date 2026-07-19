import { useEffect, useState } from "react";
import gsap from "gsap";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += Math.floor(Math.random() * 12);

      if (value >= 100) {
        value = 100;
      }

      setProgress(value);

      if (value === 100) {
        clearInterval(interval);

        gsap.to(".loader-screen", {
          y: "-100%",
          duration: 1,
          delay: 0.4,
          ease: "power4.inOut",
          onComplete,
        });
      }
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className="
      loader-screen
      fixed
      inset-0
      z-[999]
      flex
      flex-col
      items-center
      justify-center
      bg-[#09090B]
    "
    >
      <h1 className="text-6xl font-bold text-white">
        Abhishek
        <span className="text-[#D4A373]">.</span>
      </h1>

      <p className="mt-8 uppercase tracking-[0.35em] text-zinc-500">
        Loading
      </p>

      <div className="mt-8 h-[2px] w-[260px] overflow-hidden rounded-full bg-white/10">

        <div
          className="h-full bg-[#D4A373] transition-all duration-200"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

      <p className="mt-4 text-zinc-400">
        {progress}%
      </p>

    </div>
  );
};

export default Loader;