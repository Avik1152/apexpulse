import { useState } from "react";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import styles from "../css/FormInput.module.css";

export default function FormInput({
  id,
  label,
  icon = null,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === "password";
  const inputType = isPasswordField && showPassword ? "text" : type;

  function handleToggleVisibility() {
    setShowPassword((prev) => !prev);
  }

  return (
    <div className={styles.inputGroup}>
      <label htmlFor={id} className={styles.label}>
        {icon && <span className={styles.labelIcon}>{icon}</span>}
        <span>
          {label}
          {required && <span className={styles.requiredMark}> *</span>}
        </span>
      </label>

      <div className={styles.inputWrapper}>
        <input
          type={inputType}
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`${styles.inputField} ${
            isPasswordField ? styles.passwordInput : ""
          }`}
        />

        {isPasswordField && (
          <button
            type="button"
            onClick={handleToggleVisibility}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className={styles.toggleButton}
          >
            {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
          </button>
        )}
      </div>
    </div>
  );
}
