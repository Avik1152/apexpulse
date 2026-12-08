import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MdPersonOutline,
  MdOutlineMailLock,
  MdPhoneIphone,
  MdLockOutline,
} from "react-icons/md";
import FormInput from "../components/FormInput";
import PasswordStrength from "../components/PasswordStrength";
import styles from "../css/Signup.module.css";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    password: "",
    confirmPassword: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.contactNumber.trim() ||
      !formData.password.trim() ||
      !formData.confirmPassword.trim()
    ) {
      setStatusMessage("Please fill out all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setStatusMessage("Password and Confirm Password do not match.");
      return;
    }

    setStatusMessage(`Account created for ${formData.name}`);
    setFormData({
      name: "",
      email: "",
      contactNumber: "",
      password: "",
      confirmPassword: "",
    });
    navigate("/login");
  }

  return (
    <div className={styles.signupContainer}>
      <div className={styles.signupCard}>
        <div className={styles.brandHeader}>
          <Link to="/" className={styles.brandLink}>
            <h2 className={styles.brandName}>ApexPulse</h2>
          </Link>
        </div>

        <h1 className={styles.title}>Create Account</h1>
        <p className={styles.subtitle}>
          Sign up to get started with ApexPulse.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <FormInput
            id="name"
            label="Full Name"
            icon={<MdPersonOutline />}
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <FormInput
            id="email"
            label="Email Address"
            icon={<MdOutlineMailLock />}
            type="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <FormInput
            id="contactNumber"
            label="Contact Number"
            icon={<MdPhoneIphone />}
            type="tel"
            placeholder="Enter Your Contact Number"
            value={formData.contactNumber}
            onChange={handleChange}
            required
          />

          <FormInput
            id="password"
            label="Password"
            icon={<MdLockOutline />}
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <PasswordStrength password={formData.password} />

          <FormInput
            id="confirmPassword"
            label="Confirm Password"
            icon={<MdLockOutline />}
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          {statusMessage && <p className={styles.subtitle}>{statusMessage}</p>}

          <button type="submit" className={styles.submitButton}>
            Sign up
          </button>
        </form>

        <div className={styles.footerText}>
          Already registered with ApexPulse ? <br />
          <br />
          <Link to="/login" className={styles.loginLink}>
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}
