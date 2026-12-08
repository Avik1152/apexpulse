import styles from "../css/BrandLogo.module.css";

export default function BrandLogo({ showText = true }) {
  return (
    <span className={styles.logoWrapper}>
      <svg
        className={styles.logoIcon}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="8"
          fill="#0f172a"
          stroke="#38bdf8"
          strokeWidth="2"
        />
        {/* Racing Apex Track Curve */}
        <path
          d="M7 25C9.5 13 15.5 9 29 9"
          stroke="#ef4444"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Live Telemetry Pulse Line */}
        <path
          d="M7 21H13.5L16.5 14L20 25L23 18.5H29"
          stroke="#38bdf8"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <span className={styles.brandText}>
          Apex<span className={styles.brandAccent}>Pulse</span>
        </span>
      )}
    </span>
  );
}
