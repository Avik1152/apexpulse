import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineMailLock, MdLockOutline } from "react-icons/md";
import FormInput from "../components/FormInput";
import styles from "../css/Login.module.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setStatusMessage("Please enter both email and password.");
      return;
    }

    setStatusMessage(`Signed in as ${email}`);
    setEmail("");
    setPassword("");
    navigate("/dashboard");
  }

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <div className={styles.brandHeader}>
          <Link to="/" className={styles.brandLink}>
            <h2 className={styles.brandName}>ApexPulse</h2>
          </Link>
        </div>

        <h2 className={styles.title}>Login</h2>
        <p className={styles.subtitle}>Please enter your details to sign in.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <FormInput
            id="email"
            label="Email Address"
            icon={<MdOutlineMailLock />}
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <FormInput
            id="password"
            label="Password"
            icon={<MdLockOutline />}
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {statusMessage && <p className={styles.subtitle}>{statusMessage}</p>}

          <button type="submit" className={styles.submitButton}>
            Login
          </button>
        </form>

        <div className={styles.footerText}>
          Not registered with ApexPulse ? <br />
          <br />
          <Link to="/signup" className={styles.signupLink}>
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
}
