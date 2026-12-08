import styles from "../css/TelemetryReadoutCard.module.css";

export default function TelemetryReadoutCard({
  label,
  value,
  unit,
  percent,
  accent = "speed",
}) {
  const clampedPercent = Math.min(100, Math.max(0, percent));
  const fillClass = accent === "rpm" ? styles.rpmFill : styles.speedFill;

  return (
    <div className={styles.readoutTile}>
      <span className={styles.readoutLabel}>{label}</span>
      <div className={styles.readoutValueRow}>
        <span className={styles.readoutValue}>{value}</span>
        <span className={styles.unitText}>{unit}</span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={`${styles.barFill} ${fillClass}`}
          style={{ width: `${clampedPercent}%` }}
        />
      </div>
    </div>
  );
}
