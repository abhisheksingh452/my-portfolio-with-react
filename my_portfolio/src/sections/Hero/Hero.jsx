import Container from "../../components/Container";
import BackgroundGrid from "./BackgroundGrid";
import FloatingBlobs from "./FloatingBlobs";
import HeroContent from "./HeroContent";
import LiquidPanel from "./LiquidPanel";
import Navbar from "../Navbar/Navbar";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[#09090B]"
    >
      {/* Background */}
      <Navbar />
      <BackgroundGrid />
      <FloatingBlobs />

      {/* Rose Gold Glow */}
      <div className="absolute top-1/2 right-20 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[#D4A373]/20 blur-[140px] -z-10" />

      {/* Main Content */}
      <Container>
        <div
          className="
         grid
    min-h-screen
    items-center
    pt-28
    lg:grid-cols-[1.2fr_.8fr]
    gap-20
          "
        >
          {/* Left Side */}
          <HeroContent />

          {/* Right Side */}
          <div className="relative flex justify-center">
            <LiquidPanel />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;