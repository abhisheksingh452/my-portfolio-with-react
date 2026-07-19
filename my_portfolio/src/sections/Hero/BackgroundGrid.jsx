const BackgroundGrid = () => {
  return (
    <div
      className="
        absolute
        inset-0
        -z-30
        opacity-[0.03]
        bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
        bg-[size:80px_80px]
      "
    />
  );
};

export default BackgroundGrid;