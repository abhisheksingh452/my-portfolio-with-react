import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlassCard from "../../components/GlassCard";

gsap.registerPlugin(ScrollTrigger);

const AboutCard = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;

    // Scroll Reveal
    gsap.fromTo(
      card,
      {
        x: -80,
        opacity: 0,
        scale: 0.96,
      },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          once: true,
        },
      }
    );

    // Floating animation
    gsap.to(card, {
      y: -8,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Text stagger
    gsap.fromTo(
      card.querySelectorAll(".about-item"),
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          once: true,
        },
      }
    );

    // Mouse Tilt
    const move = (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = -((y / rect.height) - 0.5) * 10;

      gsap.to(card, {
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformOrigin: "center",
        duration: 0.4,
        ease: "power2.out",
      });
    };

    const leave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        y: -8,
        duration: 0.5,
      });
    };

    card.addEventListener("mousemove", move);
    card.addEventListener("mouseleave", leave);

    return () => {
      card.removeEventListener("mousemove", move);
      card.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <GlassCard
      ref={cardRef}
      className="relative h-full overflow-hidden p-10"
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -right-20
          -top-20
          h-56
          w-56
          rounded-full
          bg-[#D4A373]/10
          blur-[100px]
        "
      />

      <p className="about-item text-sm uppercase tracking-[0.3em] text-[#D4A373]">
        Who I Am
      </p>

      <h3 className="about-item mt-4 text-3xl font-bold text-white">
        Frontend Developer
        <br />
        & AI Enthusiast
      </h3>

      <p className="about-item mt-6 leading-8 text-zinc-400">
        I'm a passionate developer who enjoys creating premium,
        interactive web experiences with modern technologies.
        My focus is not just writing code but building products
        that feel smooth, elegant and intuitive.
      </p>

      <p className="about-item mt-6 leading-8 text-zinc-400">
        Currently I'm exploring Full Stack Development,
        AI applications, modern UI animations and scalable
        software architecture while preparing for product-based
        company placements.
      </p>

      <div className="about-item mt-10 grid grid-cols-2 gap-6">

        <div>
          <h4 className="text-3xl font-bold text-white">
            15+
          </h4>

          <p className="mt-2 text-zinc-500">
            Projects
          </p>
        </div>

        <div>
          <h4 className="text-3xl font-bold text-white">
            3+
          </h4>

          <p className="mt-2 text-zinc-500">
            Years Learning
          </p>
        </div>

      </div>
    </GlassCard>
  );
};

export default AboutCard;