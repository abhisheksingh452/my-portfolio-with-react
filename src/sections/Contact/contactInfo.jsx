import GlassCard from "../../components/GlassCard";

const ContactInfo = () => {
  return (
    <GlassCard className="p-8">

      <h3 className="text-3xl font-bold text-white">
        Get In Touch
      </h3>

      <p className="mt-4 text-zinc-400 leading-8">
        Have an exciting project or internship opportunity?
        I'd love to hear from you.
      </p>

      <div className="mt-10 space-y-8">

        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-[#D4A373]">
            Email
          </p>

          <p className="mt-2 text-lg text-white">
            abhisheksingh75775@gmail.com
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-[#D4A373]">
            L
          </p>

          <p className="mt-2 text-lg text-white">
            https://github.com/abhisheksingh452
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-[#D4A373]">
            LinkedIn
          </p>

          <p className="mt-2 text-lg text-white">
            linkedin.com/in/yourusername
          </p>
        </div>

      </div>

    </GlassCard>
  );
};

export default ContactInfo;