import StintStatCard from "./StintStatCard";
import TyreWearCard from "./TyreWearCard";
import styles from "../css/TyreStrategyPanel.module.css";

const DEFAULT_STRATEGY = {
  driverCode: "NOR",
  driverName: "Lando Norris",
  currentCompound: "S",
  stintLap: 9,
  maxRecommendedLaps: 18,
  wearPercent: 48,
  pitStops: 1,
  pitWindow: "Lap 16 – 20",
  plannedPlan: "Soft → Medium → Hard",
};

function getCompoundMeta(compound) {
  if (compound === "S") {
    return { name: "Soft", badgeClass: styles.tyreSoft };
  }
  if (compound === "H") {
    return { name: "Hard", badgeClass: styles.tyreHard };
  }
  return { name: "Medium", badgeClass: styles.tyreMedium };
}

export default function TyreStrategyPanel({ strategy = DEFAULT_STRATEGY }) {
  const {
    driverCode,
    driverName,
    currentCompound,
    stintLap,
    maxRecommendedLaps,
    wearPercent,
    pitStops,
    pitWindow,
    plannedPlan,
  } = strategy;

  const compoundMeta = getCompoundMeta(currentCompound);

  return (
    <section className={styles.strategyCard} aria-label="Tyre and pit strategy">
      <div className={styles.cardHeader}>
        <div>
          <h2 className={styles.cardTitle}>Tyre & Pit Strategy</h2>
          <p className={styles.subText}>
            {driverCode} • {driverName}
          </p>
        </div>

        <div className={styles.activeTyrePill}>
          <span
            className={`${styles.compoundBadge} ${compoundMeta.badgeClass}`}
          >
            {currentCompound}
          </span>
          <span className={styles.compoundName}>{compoundMeta.name}</span>
        </div>
      </div>

      <div className={styles.stintStats}>
        <StintStatCard
          label="STINT AGE"
          value={`${stintLap} / ${maxRecommendedLaps} Laps`}
        />
        <StintStatCard label="PIT STOPS" value={pitStops} />
        <StintStatCard label="PIT WINDOW" value={pitWindow} />
      </div>

      <TyreWearCard wearPercent={wearPercent} />

      <div className={styles.planFooter}>
        <span className={styles.planLabel}>STRATEGY PLAN</span>
        <span className={styles.planValue}>{plannedPlan}</span>
      </div>
    </section>
  );
}
