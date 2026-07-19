import GlassCard from "../../components/GlassCard";

const AboutCard = () => {
  return (
    <GlassCard className="p-10 h-full">

      <p className="text-sm uppercase tracking-[0.3em] text-[#D4A373]">
        Who I Am
      </p>

      <h3 className="mt-4 text-3xl font-bold text-white">
        Frontend Developer
        <br />
        & AI Enthusiast
      </h3>

      <p className="mt-6 leading-8 text-zinc-400">
        I'm a passionate developer who enjoys creating premium,
        interactive web experiences with modern technologies.
        My focus is not just writing code but building products
        that feel smooth, elegant and intuitive.
      </p>

      <p className="mt-6 leading-8 text-zinc-400">
        Currently I'm exploring Full Stack Development,
        AI applications, modern UI animations and scalable
        software architecture while preparing for product-based
        company placements.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-6">

        <div>
          <h4 className="text-2xl font-bold text-white">
            15+
          </h4>

          <p className="mt-1 text-zinc-500">
            Projects
          </p>
        </div>

        <div>
          <h4 className="text-2xl font-bold text-white">
            3+
          </h4>

          <p className="mt-1 text-zinc-500">
            Years Learning
          </p>
        </div>

      </div>

    </GlassCard>
  );
};

export default AboutCard;