import GlassCard from "../../components/GlassCard";

const ContactForm = () => {
  return (
    <GlassCard className="p-8">

      <form className="space-y-6">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 outline-none transition focus:border-[#D4A373]"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 outline-none transition focus:border-[#D4A373]"
        />

        <textarea
          rows="6"
          placeholder="Your Message"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 outline-none transition focus:border-[#D4A373]"
        />

        <button
          className="
            w-full
            rounded-xl
            bg-[#D4A373]
            py-4
            font-semibold
            text-black
            transition
            hover:scale-[1.02]
          "
        >
          Send Message
        </button>

      </form>

    </GlassCard>
  );
};

export default ContactForm;