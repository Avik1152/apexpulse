import styles from "../css/LiveToggleButton.module.css";

export default function LiveToggleButton({
  isLive = true,
  onToggle = () => {},
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isLive}
      className={`${styles.liveBtn} ${isLive ? styles.activeLive : styles.pausedLive}`}
    >
      <span className={styles.statusDot} aria-hidden="true" />
      <span>{isLive ? "Live Feed" : "Paused"}</span>
    </button>
  );
}
