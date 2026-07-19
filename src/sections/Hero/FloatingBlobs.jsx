import GlassBubble from "../../components/GlassBubble";

const bubbles = [
  // {
  //   size: 160,
  //   top: "8%",
  //   left: "5%",
  // },
  {
    size: 90,
    top: "18%",
    right: "8%",
  },
  // {
  //   size: 120,
  //   bottom: "15%",
  //   left: "10%",
  // },
  {
    size: 70,
    bottom: "12%",
    right: "15%",
  },
  {
    size: 40,
    top: "55%",
    right: "35%",
  },
];

const FloatingBlobs = () => {
  return (
    <>
      {bubbles.map((bubble, index) => (
        <GlassBubble
          key={index}
          {...bubble}
        />
      ))}
    </>
  );
};

export default FloatingBlobs;