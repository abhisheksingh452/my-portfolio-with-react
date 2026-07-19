import HeroCrystal from "./HeroCrystal";
import HeroOrbit from "./HeroOrbit";
import HeroParticles from "./HeroParticles";

const LiquidPanel = () => {
  return (
    <div
      className="
        relative
        flex
        items-center
        justify-center
        w-[620px]
        h-[720px]
        isolate
      "
    >
      {/* Background Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <HeroParticles />
      </div>

      {/* Rotating Orbit */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
        <HeroOrbit />
      </div>

      {/* Crystal (Always Static) */}
      <div className="relative z-20">
        <HeroCrystal />
      </div>
    </div>
  );
};

export default LiquidPanel;