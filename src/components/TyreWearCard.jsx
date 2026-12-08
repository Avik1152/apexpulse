import styles from "../css/TyreWearCard.module.css";

function getWearClass(wearPercent) {
  if (wearPercent >= 75) return styles.wearHigh;
  if (wearPercent >= 45) return styles.wearMedium;
  return styles.wearLow;
}

export default function TyreWearCard({ wearPercent = 0 }) {
  const clampedWear = Math.min(100, Math.max(0, wearPercent));
  const wearClass = getWearClass(clampedWear);

  return (
    <div className={styles.wearSection}>
      <div className={styles.wearHeader}>
        <span className={styles.wearLabel}>ESTIMATED TYRE WEAR</span>
        <span className={`${styles.wearPct} ${wearClass}`}>{clampedWear}%</span>
      </div>

      <div className={styles.wearTrack}>
        <div
          className={`${styles.wearFill} ${wearClass}`}
          style={{ width: `${clampedWear}%` }}
        />
      </div>
    </div>
  );
}
