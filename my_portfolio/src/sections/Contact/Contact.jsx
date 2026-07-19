import Container from "../../components/Container";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import useReveal from "../../hooks/useReveal";

const Contact = () => {
  const revealRef = useReveal();

  return (
    <section
      ref={revealRef}
      id="contact"
      className="relative overflow-hidden bg-[#09090B] py-32"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-[#D4A373]/10 blur-[150px]" />

      <Container>

        {/* Heading */}

        <div className="mb-20 text-center">

          <p className="text-sm uppercase tracking-[0.35em] text-[#D4A373]">
            Contact
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Let's Build Something Amazing
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-zinc-400">
            I'm always open to internships, freelance work,
            collaborations and exciting AI projects.
          </p>

        </div>

        {/* Content */}

        <div className="grid gap-12 lg:grid-cols-2">

          <ContactInfo />

          <ContactForm />

        </div>

      </Container>

    </section>
  );
};

export default Contact;