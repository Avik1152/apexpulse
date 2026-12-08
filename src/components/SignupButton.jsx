import { Link } from "react-router-dom";
import styles from "../css/SignupButton.module.css";

export default function SignupButton({ to = "/Signup", label = "Sign Up" }) {
  return (
    <Link to={to} className={styles.btnsignup}>
      {label}
    </Link>
  );
}
