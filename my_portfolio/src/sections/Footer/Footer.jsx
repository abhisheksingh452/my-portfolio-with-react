import useReveal from "../../hooks/useReveal";

const Footer = () => {
  const revealRef = useReveal();

  return (
    <footer
      ref={revealRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#09090B]"
    >

      {/* Glow */}

      <div className="absolute left-1/2 top-0 h-60 w-60 -translate-x-1/2 rounded-full bg-[#D4A373]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-12">

        {/* CTA */}

        <div className="text-center">

          <p className="text-xs uppercase tracking-[0.35em] text-[#D4A373]">
            Ready to Collaborate?
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white lg:text-4xl">
            Let's Build Something Amazing.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-zinc-400">
            Open for internships, freelance projects and AI collaborations.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">

            <a
              href="#contact"
              className="rounded-full bg-[#D4A373] px-6 py-3 font-semibold text-black transition duration-300 hover:scale-105"
            >
              Hire Me
            </a>

            <a
              href="/resume.pdf"
              className="rounded-full border border-white/10 px-6 py-3 text-white transition duration-300 hover:border-[#D4A373]"
            >
              Download Resume
            </a>

          </div>

        </div>

        {/* Divider */}

        <div className="my-10 h-px bg-white/10" />

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">

          <div>

            <h3 className="text-2xl font-bold text-white">
              Abhishek
              <span className="text-[#D4A373]">.</span>
            </h3>

            <p className="mt-1 text-sm text-zinc-500">
              AI Engineer • Full Stack Developer
            </p>

          </div>

          <div className="flex items-center gap-6 text-sm">

            <a
              href="#"
              className="text-zinc-400 transition hover:text-[#D4A373]"
            >
              GitHub
            </a>

            <a
              href="#"
              className="text-zinc-400 transition hover:text-[#D4A373]"
            >
              LinkedIn
            </a>

            <a
              href="mailto:yourmail@gmail.com"
              className="text-zinc-400 transition hover:text-[#D4A373]"
            >
              Email
            </a>

          </div>

        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-center text-xs text-zinc-500">
          © 2026 Abhishek Singh • Built with React • Tailwind CSS • GSAP
        </div>

      </div>

    </footer>
  );
};

export default Footer;