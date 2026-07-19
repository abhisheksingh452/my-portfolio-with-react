import Timeline from "./Timeline";
import ExperienceOrb from "./ExperienceOrb";
import useReveal from "../../hooks/useReveal";

const Experience = () => {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      id="experience"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[650px]
          w-[650px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D4A373]/5
          blur-[180px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <div className="mb-16 text-center">

          <p className="text-sm uppercase tracking-[0.4em] text-[#D4A373]">
            JOURNEY
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white lg:text-6xl">
            My Experience
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
            My journey from learning programming fundamentals to building
            production-ready AI applications and full-stack products.
          </p>

        </div>

        {/* Timeline + Orb */}

        <div
          className="
            relative
            flex
            items-center
            justify-between
            gap-16
          "
        >

          {/* Timeline */}

          <div className="flex-1 max-w-[620px]">

            <Timeline />

          </div>

          {/* Orb */}

          <div
            className="
              hidden
              xl:flex
              w-[260px]
              shrink-0
              items-center
              justify-center
              self-center
            "
          >

            <ExperienceOrb />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;