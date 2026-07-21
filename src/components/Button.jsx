import { forwardRef } from "react";
import useMagnetic from "../hooks/useMagnetic";

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      className = "",
      as = "button",
      ...props
    },
    forwardedRef
  ) => {
    const magneticRef = useMagnetic();

    const ref = forwardedRef || magneticRef;

    const Component = as;

    return (
      <Component
        ref={ref}
        {...props}
        className={`
          group
          relative
          inline-flex
          items-center
          justify-center
          overflow-hidden
          rounded-full
          px-7
          py-3
          font-medium
          transition-all
          duration-300
          will-change-transform

          ${
            variant === "primary"
              ? `
                bg-[#D4A373]
                text-black
                hover:shadow-[0_0_40px_rgba(212,163,115,.45)]
              `
              : `
                border
                border-white/10
                bg-white/5
                text-white
                backdrop-blur-xl
                hover:border-[#D4A373]
              `
          }

          ${className}
        `}
      >
        {/* Shine */}

        <span
          className="
            absolute
            inset-0
            -translate-x-full
            bg-gradient-to-r
            from-transparent
            via-white/20
            to-transparent
            transition-transform
            duration-700
            group-hover:translate-x-full
          "
        />

        {/* Text */}

        <span className="relative z-10">
          {children}
        </span>
      </Component>
    );
  }
);

Button.displayName = "Button";

export default Button;