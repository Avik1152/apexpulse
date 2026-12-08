import { Link } from "react-router-dom";
import styles from "../css/CtaBanner.module.css";

export default function CtaBanner({
  title = "Ready to Dive Into the Project?",
  subtitle = "Create an account or sign in to continue exploring features and workflows.",
  buttonLabel = "Get Started",
  to = "/Signup",
}) {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.ctaBox}>
        <div className={styles.ctaTextGroup}>
          <h2 className={styles.ctaTitle}>{title}</h2>
          <p className={styles.ctaSubtitle}>{subtitle}</p>
        </div>

        <Link to={to} className={styles.ctaButton}>
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
