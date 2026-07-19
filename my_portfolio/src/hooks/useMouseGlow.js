import { useEffect, useRef } from "react";
import gsap from "gsap";

const useMouseGlow = () => {
  const ref = useRef(null);

  useEffect(() => {
    const card = ref.current;

    if (!card) return;

    const glow = card.querySelector(".mouse-glow");

    if (!glow) return;

    const move = (e) => {
      const rect = card.getBoundingClientRect();

      gsap.to(glow, {
        x: e.clientX - rect.left - 100,
        y: e.clientY - rect.top - 100,
        opacity: 1,
        duration: 0.25,
      });
    };

    const leave = () => {
      gsap.to(glow, {
        opacity: 0,
        duration: 0.3,
      });
    };

    card.addEventListener("mousemove", move);
    card.addEventListener("mouseleave", leave);

    return () => {
      card.removeEventListener("mousemove", move);
      card.removeEventListener("mouseleave", leave);
    };
  }, []);

  return ref;
};

export default useMouseGlow;