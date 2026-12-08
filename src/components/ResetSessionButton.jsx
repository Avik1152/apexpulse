import styles from "../css/ResetSessionButton.module.css";

export default function ResetSessionButton({
  onReset = () => {},
  label = "Reset Session",
}) {
  return (
    <button type="button" onClick={onReset} className={styles.resetBtn}>
      {label}
    </button>
  );
}
