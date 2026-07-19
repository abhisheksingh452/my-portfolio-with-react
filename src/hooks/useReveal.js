import { useEffect, useRef } from "react";
import { reveal } from "../animations/scrollReveal";

const useReveal = () => {
  const ref = useRef(null);

  useEffect(() => {
    reveal(ref.current);
  }, []);

  return ref;
};

export default useReveal;