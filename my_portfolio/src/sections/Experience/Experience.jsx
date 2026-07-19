import Container from "../../components/Container";
import Timeline from "./Timeline";
import useReveal from "../../hooks/useReveal";

const Experience = () => {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      id="experience"
      className="py-28 bg-[#09090B]"
    >
      <Container>

        {/* Section Heading */}

        <div className="text-center">

          <p className="text-sm uppercase tracking-[0.35em] text-[#D4A373]">
            Journey
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            My Experience
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-zinc-400">
            My journey from learning programming fundamentals to building
            full-stack AI applications and production-ready software.
          </p>

        </div>

        {/* Timeline */}

        <Timeline />

      </Container>
    </section>
  );
};

export default Experience;