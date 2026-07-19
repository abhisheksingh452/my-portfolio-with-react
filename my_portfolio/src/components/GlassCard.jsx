import { forwardRef } from "react";

const GlassCard = forwardRef(
  (
    {
      children,
      className = "",
      hover = true,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        {...props}
        className={`
          group
          relative
          overflow-hidden
          rounded-[32px]
          border
          border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          shadow-[0_20px_60px_rgba(0,0,0,.35)]

          transform-gpu
          will-change-transform

          transition-[border,box-shadow]
          duration-500

          ${
            hover
              ? "hover:border-[#D4A373]/30 hover:shadow-[0_30px_80px_rgba(212,163,115,.18)]"
              : ""
          }

          ${className}
        `}
      >
        {/* Top Reflection */}

        <div
          className="
            pointer-events-none
            absolute
            left-8
            top-0
            h-24
            w-40
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        {/* Bottom Glow */}

        <div
          className="
            pointer-events-none
            absolute
            -right-16
            -bottom-16
            h-40
            w-40
            rounded-full
            bg-[#D4A373]/10
            blur-[90px]
            transition-all
            duration-500
            group-hover:bg-[#D4A373]/20
          "
        />

        {/* Mouse Glow */}

        <div
          className="
            mouse-glow
            pointer-events-none
            absolute
            left-0
            top-0
            h-56
            w-56
            rounded-full
            bg-[#D4A373]/15
            blur-[100px]
            opacity-0
          "
        />

        {/* Inner Border */}

        <div
          className="
            pointer-events-none
            absolute
            inset-[1px]
            rounded-[31px]
            border
            border-white/5
          "
        />

        {/* Content */}

        <div className="relative z-10 h-full">
          {children}
        </div>
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";

export default GlassCard;