import { useEffect } from "react";

function useClickOutside(ref, isActive, onClickOutside) {
  useEffect(() => {
    if (!isActive) return;

    const handleMouseDown = (e) => {
      if (!ref.current?.contains(e.target)) onClickOutside();
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [ref, isActive, onClickOutside]);
}

export default useClickOutside;
