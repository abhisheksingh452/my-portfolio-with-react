import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Container from "../../components/Container";
import CertificateCard from "./CertificateCard";
import CertificationCrystal from "./CertificationCrystal";
import useReveal from "../../hooks/useReveal";

gsap.registerPlugin(ScrollTrigger);

const certificates = [
  {
    icon: "☁️",
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2026",
    link: "#",
  },
  {
    icon: "🤖",
    title: "Machine Learning",
    issuer: "Coursera",
    year: "2025",
    link: "#",
  },
  {
    icon: "📊",
    title: "IBM Data Analytics",
    issuer: "IBM",
    year: "2025",
    link: "#",
  },
  {
    icon: "💻",
    title: "Full Stack Development",
    issuer: "Udemy",
    year: "2026",
    link: "#",
  },
];

const Certifications = () => {
  const revealRef = useReveal();
  const cardsRef = useRef(null);

  useEffect(() => {
    const cards =
      cardsRef.current.querySelectorAll(".certificate-card");

    gsap.fromTo(
      cards,
      {
        x: -350,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.18,
        ease: "power4.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 75%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      ref={revealRef}
      id="certifications"
      className="relative overflow-hidden py-28 bg-[#09090B]"
    >
      <Container>

        <div className="grid items-center gap-20 lg:grid-cols-[320px_1fr]">

          {/* Crystal */}

          <div className="hidden lg:flex justify-center">

            <CertificationCrystal />

          </div>

          {/* Cards */}

          <div ref={cardsRef}>

            <div className="mb-12">

              <p className="text-sm uppercase tracking-[0.35em] text-[#D4A373]">
                Certifications
              </p>

              <h2 className="mt-4 text-5xl font-bold text-white">
                Learning Never Stops.
              </h2>

              <p className="mt-6 max-w-2xl leading-8 text-zinc-400">
                Every certification represents another step toward becoming
                a better AI Engineer and Full Stack Developer.
              </p>

            </div>

            <div className="space-y-6">

              {certificates.map((certificate) => (
                <CertificateCard
                  key={certificate.title}
                  {...certificate}
                />
              ))}

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
};

export default Certifications;