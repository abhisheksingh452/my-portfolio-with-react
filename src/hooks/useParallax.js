import { useEffect, useRef } from "react";
import gsap from "gsap";

const useParallax = (speed = 25) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const move = (e) => {
      const x =
        (e.clientX / window.innerWidth - 0.5) * speed;

      const y =
        (e.clientY / window.innerHeight - 0.5) * speed;

      gsap.to(element, {
        x,
        y,
        duration: 0.8,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, [speed]);

  return ref;
};

export default useParallax;