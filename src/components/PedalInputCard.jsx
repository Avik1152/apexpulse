import styles from "../css/PedalInputCard.module.css";

export default function PedalInputCard({
  label,
  percentage = 0,
  variant = "throttle",
}) {
  const clamped = Math.min(100, Math.max(0, percentage));
  const isBrake = variant === "brake";

  return (
    <div className={styles.pedalBox}>
      <div className={styles.pedalHeader}>
        <span className={styles.pedalLabel}>{label}</span>
        <span className={isBrake ? styles.brakePct : styles.throttlePct}>
          {clamped}%
        </span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={`${styles.barFill} ${
            isBrake ? styles.brakeFill : styles.throttleFill
          }`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
