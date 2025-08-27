import { useEffect, useRef } from "react";

const useHandleOutsideClick = (callback) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (elementRef.current && !elementRef.current.contains(event.target)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
    };
  }, [callback]);

  return elementRef;
};

export default useHandleOutsideClick;
