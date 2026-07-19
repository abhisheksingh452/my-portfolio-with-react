import { useEffect, useRef } from "react";
import gsap from "gsap";

const useTilt = (options = {}) => {
  const {
    rotate = 18,
    scale = 1.02,
    perspective = 1000,
    duration = 0.3,
  } = options;

  const ref = useRef(null);

  useEffect(() => {
    const card = ref.current;

    if (!card) return;

    const glow = card.querySelector(".mouse-glow");
    const image = card.querySelector(".tilt-image");

    const handleMove = (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY =
        ((x / rect.width) - 0.5) * rotate;

      const rotateX =
        -((y / rect.height) - 0.5) * rotate;

      gsap.to(card, {
        rotateX,
        rotateY,
        scale,
        duration,
        ease: "power2.out",
        transformPerspective: perspective,
        transformOrigin: "center center",
      });

      if (glow) {
        gsap.to(glow, {
          x: x - 120,
          y: y - 120,
          opacity: 1,
          duration: 0.25,
        });
      }

      if (image) {
        gsap.to(image, {
          scale: 1.08,
          duration: 0.4,
        });
      }
    };

    const handleLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.6,
        ease: "power3.out",
      });

      if (glow) {
        gsap.to(glow, {
          opacity: 0,
          duration: 0.35,
        });
      }

      if (image) {
        gsap.to(image, {
          scale: 1,
          duration: 0.4,
        });
      }
    };

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);

    return () => {
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", handleLeave);
    };
  }, [rotate, scale, perspective, duration]);

  return ref;
};

export default useTilt;