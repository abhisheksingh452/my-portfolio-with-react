import { useEffect, useRef } from "react";
import staggerReveal from "../animations/staggerReveal";

const useStaggerReveal = (selector = ".stagger-item") => {
  const ref = useRef(null);

  useEffect(() => {
    staggerReveal(ref.current, selector);
  }, [selector]);

  return ref;
};

export default useStaggerReveal;