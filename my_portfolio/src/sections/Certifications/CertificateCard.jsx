const CertificateCard = ({
  icon,
  title,
  issuer,
  year,
  link,
}) => {
  return (
    <div
      className="
        group
        ml-auto
        w-full
        max-w-md
        rounded-2xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        p-5
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#D4A373]/50
        hover:shadow-[0_20px_50px_rgba(212,163,115,0.15)]
      "
    >
      {/* Top */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              bg-[#D4A373]/10
              text-2xl
            "
          >
            {icon}
          </div>

          <div>

            <h3 className="text-lg font-semibold text-white">
              {title}
            </h3>

            <p className="text-sm text-zinc-400">
              {issuer}
            </p>

          </div>

        </div>

        <span
          className="
            rounded-full
            border
            border-[#D4A373]/30
            px-3
            py-1
            text-xs
            text-[#D4A373]
          "
        >
          {year}
        </span>

      </div>

      {/* Bottom */}

      <div className="mt-5 flex items-center justify-end">

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="
            text-sm
            font-medium
            text-[#D4A373]
            transition
            hover:translate-x-1
          "
        >
          View Certificate →
        </a>

      </div>
    </div>
  );
};

export default CertificateCard;