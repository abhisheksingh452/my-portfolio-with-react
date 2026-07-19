import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const staggerReveal = (container, selector) => {
  if (!container) return;

  const items = container.querySelectorAll(selector);

  gsap.from(items, {
    y: 70,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: container,
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
  });
};

export default staggerReveal;