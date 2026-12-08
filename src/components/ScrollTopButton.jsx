import { useState, useEffect } from "react";
import styles from "../css/ScrollTopButton.module.css";

export default function ScrollTopButton({ threshold = 300 }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > threshold);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className={`${styles.scrollTopBtn} ${isVisible ? styles.visible : ""}`}
    >
      <span className={styles.arrowIcon} aria-hidden="true">
        ↑
      </span>
    </button>
  );
}
