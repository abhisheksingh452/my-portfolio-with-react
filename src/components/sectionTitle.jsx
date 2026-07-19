const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-16 text-center">
      <p className="text-pink-400 uppercase tracking-[0.3em] text-sm">
        {subtitle}
      </p>

      <h2 className="mt-3 text-4xl md:text-5xl font-bold">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;