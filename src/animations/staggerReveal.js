import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const staggerReveal = (container, selector) => {
  if (!container) return;

  const items = container.querySelectorAll(selector);

  gsap.fromTo(
    items,
    {
      opacity: 0,
      y: 60,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      overwrite: "auto",
      clearProps: "transform", // ⭐ Important
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        once: true,
      },
    }
  );
};

export default staggerReveal;