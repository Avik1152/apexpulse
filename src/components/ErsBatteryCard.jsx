import styles from "../css/ErsBatteryCard.module.css";

export default function ErsBatteryCard({ percentage = 0 }) {
  const clamped = Math.min(100, Math.max(0, percentage));

  return (
    <div className={styles.ersBox}>
      <div className={styles.ersHeader}>
        <span className={styles.ersLabel}>ERS BATTERY</span>
        <span className={styles.ersPct}>{clamped}%</span>
      </div>
      <div className={styles.barTrack}>
        <div className={styles.ersFill} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
