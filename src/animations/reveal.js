import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const reveal = (element, options = {}) => {
  gsap.fromTo(
    element,
    {
      y: options.y || 60,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: options.duration || 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: options.start || "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );
};