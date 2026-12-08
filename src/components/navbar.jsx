// import "../css/nav.css";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import LoginButton from "./LoginButton";
import SignupButton from "./SignupButton";
import styles from "../css/Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navbrand}>
        <Link to="/" aria-label="ApexPulse Home">
          <BrandLogo />
        </Link>
      </div>

      <div className={styles.navbuttons}>
        <LoginButton />
        <SignupButton />
      </div>
    </nav>
  );
}
