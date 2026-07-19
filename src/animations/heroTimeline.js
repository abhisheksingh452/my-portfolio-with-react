import gsap from "gsap";

export const heroTimeline = (items) => {
  const validItems = items.filter(Boolean);

  gsap.set(validItems, {
    opacity: 0,
    y: 60,
  });

  gsap.to(validItems, {
    opacity: 1,
    y: 0,
    duration: 1.1,
    stagger: 0.16,
    ease: "power4.out",
    clearProps: "all",
  });
};