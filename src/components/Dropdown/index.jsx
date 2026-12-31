import { useRef, useState } from "react";
import useClickOutside from "../../hook/useClickOutside";
import styles from "./Dropdown.module.scss";

function Dropdown({ trigger, label, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useClickOutside(wrapperRef, isOpen, () => setIsOpen(false));

  const handlePanelClick = (e) => {
    if (e.target.closest("a, button")) setIsOpen(false);
  };
  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-label={label}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {trigger}
      </button>
      {isOpen && (
        <div className={styles.panel} onClick={handlePanelClick}>
          {children}
        </div>
      )}{" "}
    </div>
  );
}

export default Dropdown;
