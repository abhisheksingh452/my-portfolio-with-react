import gsap from "gsap";

const crystalAnimation = (container) => {
  if (!container) return;

  const crystal = container.querySelector(".crystal");
  const orbs = container.querySelectorAll(".orb");

  // Floating crystal
  gsap.to(crystal, {
    y: -18,
    rotation: 360,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // Orbiting glass balls
  orbs.forEach((orb, i) => {
    gsap.to(orb, {
      rotation: 360,
      transformOrigin: "center center",
      duration: 6 + i * 2,
      repeat: -1,
      ease: "none",
    });

    gsap.to(orb, {
      y: i % 2 === 0 ? -15 : 15,
      duration: 2 + i,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  // Mouse Parallax
  container.addEventListener("mousemove", (e) => {
    const rect = container.getBoundingClientRect();

    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;

    gsap.to(crystal, {
      x,
      y,
      duration: 0.8,
      ease: "power3.out",
    });
  });

  container.addEventListener("mouseleave", () => {
    gsap.to(crystal, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  });
};

export default crystalAnimation;