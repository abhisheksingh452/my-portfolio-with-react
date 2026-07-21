import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import gsap from "gsap";

const navItems = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Certifications",
  "Contact",
];

const Navbar = () => {
  const [active, setActive] = useState("");
  const indicatorRef = useRef(null);
  const navRefs = useRef({});

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = entry.target.id;
          setActive(id);

          const element = navRefs.current[id];

          if (!element || !indicatorRef.current) return;

          gsap.to(indicatorRef.current, {
            x: element.offsetLeft,
            width: element.offsetWidth,
            duration: 0.35,
            ease: "power3.out",
          });
        });
      },
      {
        threshold: 0.55,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      gsap.to(".navbar", {
        backgroundColor:
          window.scrollY > 40
            ? "rgba(9,9,11,.85)"
            : "rgba(9,9,11,.15)",
        backdropFilter:
          window.scrollY > 40
            ? "blur(24px)"
            : "blur(10px)",
        borderColor:
          window.scrollY > 40
            ? "rgba(255,255,255,.12)"
            : "rgba(255,255,255,.05)",
        duration: 0.4,
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = (e) => {
    e.preventDefault();

    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

        {/* Logo */}

        <a
          href="#hero"
          className="text-3xl font-bold text-white"
        >
          A<span className="text-[#D4A373]">.</span>
        </a>

        {/* Navbar */}

        <nav
          className="
            navbar
            relative
            hidden
            md:flex
            items-center
            rounded-full
            border
            border-white/10
            bg-white/[0.05]
            px-4
            py-3
            backdrop-blur-xl
          "
        >
          {/* Active Indicator */}

          <div
            ref={indicatorRef}
            className="
              absolute
              left-0
              top-2
              h-[calc(100%-16px)]
              rounded-full
              border
              border-[#D4A373]/20
              bg-[#D4A373]/10
            "
          />

          {navItems.map((item) => {
            const id = item.toLowerCase();

            return (
              <a
                key={item}
                href={`#${id}`}
                ref={(el) => (navRefs.current[id] = el)}
                className={`
                  relative
                  z-10
                  rounded-full
                  px-6
                  py-2
                  text-sm
                  transition-colors
                  duration-300
                  ${
                    active === id
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  }
                `}
              >
                {item}
              </a>
            );
          })}
        </nav>

        {/* Right Side */}

        <div className="hidden md:flex items-center gap-4">

          {/* GitHub */}

          <a
            href="https://github.com/abhisheksingh452"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-white/5
              text-zinc-300
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#D4A373]/40
              hover:bg-[#D4A373]/10
              hover:text-[#D4A373]
            "
          >
            <FaGithub size={18} />
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/abhishek-kumar-singh-90589a328/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-white/5
              text-zinc-300
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#D4A373]/40
              hover:bg-[#D4A373]/10
              hover:text-[#D4A373]
            "
          >
            <FaLinkedinIn size={18} />
          </a>

          {/* Let's Talk */}

          <a
            href="#contact"
            onClick={scrollToContact}
            className="
              rounded-full
              border
              border-[#D4A373]/30
              bg-[#D4A373]/10
              px-6
              py-3
              text-[#D4A373]
              transition-all
              duration-300
              hover:bg-[#D4A373]
              hover:text-black
            "
          >
            Let's Talk
          </a>

        </div>

        {/* Mobile */}

        <button
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-white/5
            md:hidden
          "
        >
          <Menu size={22} />
        </button>

      </div>
    </header>
  );
};

export default Navbar;