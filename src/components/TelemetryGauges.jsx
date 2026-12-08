import TelemetryReadoutCard from "./TelemetryReadoutCard";
import PedalInputCard from "./PedalInputCard";
import ErsBatteryCard from "./ErsBatteryCard";
import styles from "../css/TelemetryGauges.module.css";

const DEFAULT_TELEMETRY = {
  driverCode: "NOR",
  driverName: "Lando Norris",
  team: "McLaren",
  speed: 318,
  maxSpeed: 350,
  gear: 8,
  rpm: 11420,
  maxRpm: 12500,
  throttle: 100,
  brake: 0,
  ers: 74,
};

export default function TelemetryGauges({ telemetry = DEFAULT_TELEMETRY }) {
  const {
    driverCode,
    driverName,
    team,
    speed,
    maxSpeed = 350,
    gear,
    rpm,
    maxRpm = 12500,
    throttle,
    brake,
    ers,
  } = telemetry;

  const speedPercent = Math.round((speed / maxSpeed) * 100);
  const rpmPercent = Math.round((rpm / maxRpm) * 100);

  return (
    <section className={styles.telemetryCard} aria-label="Car telemetry">
      <div className={styles.cardHeader}>
        <div>
          <h2 className={styles.cardTitle}>Live Telemetry</h2>
          <p className={styles.driverSub}>
            <span className={styles.driverBadge}>{driverCode}</span>
            <span>{driverName}</span>
            <span className={styles.teamText}>• {team}</span>
          </p>
        </div>

        <div className={styles.gearBox} aria-label={`Gear ${gear}`}>
          <span className={styles.gearLabel}>GEAR</span>
          <span className={styles.gearNumber}>{gear}</span>
        </div>
      </div>

      <div className={styles.primaryReadouts}>
        <TelemetryReadoutCard
          label="SPEED"
          value={speed}
          unit="km/h"
          percent={speedPercent}
          accent="speed"
        />
        <TelemetryReadoutCard
          label="ENGINE RPM"
          value={rpm}
          unit="RPM"
          percent={rpmPercent}
          accent="rpm"
        />
      </div>

      <div className={styles.pedalGrid}>
        <PedalInputCard
          label="THROTTLE"
          percentage={throttle}
          variant="throttle"
        />
        <PedalInputCard label="BRAKE" percentage={brake} variant="brake" />
      </div>

      <ErsBatteryCard percentage={ers} />
    </section>
  );
}
