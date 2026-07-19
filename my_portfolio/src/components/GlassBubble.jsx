const GlassBubble = ({
  size = 120,
  top,
  left,
  right,
  bottom,
  className = "",
}) => {
  return (
    <div
      className={`absolute ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        top,
        left,
        right,
        bottom,
      }}
    >
      {/* Main Bubble */}
      <div
        className="
          relative
          h-full
          w-full
          rounded-full
          overflow-hidden
          border
          border-white/10
          bg-white/[0.05]
          backdrop-blur-[30px]
          shadow-[0_10px_50px_rgba(0,0,0,0.25)]
        "
      >
        {/* Large Reflection */}
        <div
          className="
            absolute
            top-[18%]
            left-[18%]
            h-[28%]
            w-[28%]
            rounded-full
            bg-white/25
            blur-xl
          "
        />

        {/* Small Reflection */}
        <div
          className="
            absolute
            top-[45%]
            left-[65%]
            h-[10%]
            w-[10%]
            rounded-full
            bg-white/40
            blur-sm
          "
        />

        {/* Inner Ring */}
        <div
          className="
            absolute
            inset-[10%]
            rounded-full
            border
            border-white/10
          "
        />

        {/* Bottom Glow */}
        <div
          className="
            absolute
            bottom-[12%]
            left-1/2
            h-[18%]
            w-[40%]
            -translate-x-1/2
            rounded-full
            bg-[#D4A373]/30
            blur-xl
          "
        />

        {/* Soft Edge Glow */}
        <div
          className="
            absolute
            inset-0
            rounded-full
            shadow-[inset_0_0_25px_rgba(255,255,255,0.08)]
          "
        />
      </div>
    </div>
  );
};

export default GlassBubble;