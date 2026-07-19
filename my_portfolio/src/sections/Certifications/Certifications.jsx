import Container from "../../components/Container";
import CertificateCard from "./CertificateCard";
import useReveal from "../../hooks/useReveal";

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

  return (
    <section
      ref={revealRef}
      id="certifications"
      className="py-28 bg-[#09090B]"
    >
      <Container>

        <div className="grid gap-20 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Left Side */}

          <div className="sticky top-28 h-fit">

            <p className="text-sm uppercase tracking-[0.35em] text-[#D4A373]">
              Certifications
            </p>

            <h2 className="mt-4 text-5xl font-bold text-white">
              Learning
              <br />
              Never Stops.
            </h2>

            <p className="mt-6 leading-8 text-zinc-400">
              Every certification represents a milestone in my journey to become
              a better AI Engineer and Full Stack Developer.
            </p>

          </div>

          {/* Right Side */}

          <div className="space-y-6">

            {certificates.map((certificate) => (
              <CertificateCard
                key={certificate.title}
                {...certificate}
              />
            ))}

          </div>

        </div>

      </Container>
    </section>
  );
};

export default Certifications;