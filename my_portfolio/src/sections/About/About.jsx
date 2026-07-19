import AboutCard from "./AboutCard";
import TechStack from "./TechStack";
import useReveal from "../../hooks/useReveal";

const About = () => {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      id="about"
      className="relative py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <div className="mb-20 text-center">

          <p className="text-sm uppercase tracking-[0.35em] text-[#D4A373]">
            About Me
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Building experiences,
            <br />
            not just websites.
          </h2>

        </div>

        {/* Content */}

        <div className="grid gap-8 lg:grid-cols-2">

          <AboutCard />

          <TechStack />

        </div>

      </div>
    </section>
  );
};

export default About;