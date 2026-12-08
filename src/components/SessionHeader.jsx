import styles from "../css/SessionHeader.module.css";

const DEFAULT_SESSION = {
  grandPrix: "British Grand Prix — Silverstone Circuit",
  sessionType: "RACE",
  currentLap: 38,
  totalLaps: 52,
  flagStatus: "GREEN FLAG",
  trackTemp: "34°C",
  airTemp: "22°C",
  drsStatus: "ENABLED",
};

export default function SessionHeader({ session = DEFAULT_SESSION }) {
  const {
    grandPrix,
    sessionType,
    currentLap,
    totalLaps,
    flagStatus,
    trackTemp,
    airTemp,
    drsStatus,
  } = session;

  const flagClass =
    flagStatus === "SAFETY CAR"
      ? styles.flagSc
      : flagStatus === "VIRTUAL SAFETY CAR"
        ? styles.flagVsc
        : flagStatus === "RED FLAG"
          ? styles.flagRed
          : styles.flagGreen;

  return (
    <header className={styles.sessionBar} aria-label="Race session status">
      <div className={styles.raceInfo}>
        <span className={styles.sessionTag}>{sessionType}</span>
        <h1 className={styles.grandPrixTitle}>{grandPrix}</h1>
      </div>

      <div className={styles.metricsGroup}>
        <div className={styles.metricPill}>
          <span className={styles.metricLabel}>LAP</span>
          <span className={styles.metricValue}>
            {currentLap} / {totalLaps}
          </span>
        </div>

        <div className={`${styles.metricPill} ${flagClass}`}>
          <span className={styles.metricLabel}>TRACK</span>
          <span className={styles.metricValue}>{flagStatus}</span>
        </div>

        <div className={styles.metricPill}>
          <span className={styles.metricLabel}>DRS</span>
          <span className={styles.drsValue}>{drsStatus}</span>
        </div>

        <div className={styles.weatherGroup}>
          <span className={styles.weatherItem}>Track {trackTemp}</span>
          <span className={styles.weatherDivider}>|</span>
          <span className={styles.weatherItem}>Air {airTemp}</span>
        </div>
      </div>
    </header>
  );
}
