import gsap from "gsap";

export const heroTimeline = (items) => {
  const validItems = items.filter(Boolean);

  gsap.set(validItems, {
    opacity: 0,
    y: 40,
  });

  gsap.to(validItems, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out",
    clearProps: "opacity,transform",
  });
};