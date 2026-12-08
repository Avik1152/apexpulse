import styles from "../css/PasswordStrength.module.css";

function evaluatePassword(password) {
  const checks = [
    {
      id: "length",
      label: "At least 8 characters",
      passed: password.length >= 8,
    },
    {
      id: "lower",
      label: "Lowercase letter (a-z)",
      passed: /[a-z]/.test(password),
    },
    {
      id: "upper",
      label: "Uppercase letter (A-Z)",
      passed: /[A-Z]/.test(password),
    },
    { id: "number", label: "Number (0-9)", passed: /\d/.test(password) },
    {
      id: "symbol",
      label: "Special character (!@#$%)",
      passed: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const score = checks.filter((item) => item.passed).length;

  if (!password) {
    return { score: 0, label: "Enter a password", level: "empty", checks };
  }
  if (score <= 2) {
    return { score: 1, label: "Weak", level: "weak", checks };
  }
  if (score === 3) {
    return { score: 2, label: "Fair", level: "fair", checks };
  }
  if (score === 4) {
    return { score: 3, label: "Good", level: "good", checks };
  }
  return { score: 4, label: "Strong", level: "strong", checks };
}

export default function PasswordStrength({ password = "" }) {
  const { score, label, level, checks } = evaluatePassword(password);

  return (
    <div className={styles.strengthBox} aria-live="polite">
      <div className={styles.headerRow}>
        <span className={styles.title}>Password Strength</span>
        <span className={`${styles.badge} ${styles[level]}`}>{label}</span>
      </div>

      <div className={styles.meterGrid} aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={`${styles.segment} ${
              score >= segment ? styles[level] : ""
            }`}
          />
        ))}
      </div>

      <ul className={styles.ruleList}>
        {checks.map((rule) => (
          <li
            key={rule.id}
            className={`${styles.ruleItem} ${
              rule.passed ? styles.passed : styles.pending
            }`}
          >
            <span className={styles.ruleIndicator}>
              {rule.passed ? "✓" : "•"}
            </span>
            <span>{rule.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
