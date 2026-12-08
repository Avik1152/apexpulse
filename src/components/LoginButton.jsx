import { Link } from "react-router-dom";
import styles from "../css/LoginButton.module.css";

export default function LoginButton({ to = "/Login", label = "Login" }) {
  return (
    <Link to={to} className={styles.btnlogin}>
      {label}
    </Link>
  );
}
