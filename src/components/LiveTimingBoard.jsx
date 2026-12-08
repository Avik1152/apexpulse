import styles from "../css/LiveTimingBoard.module.css";

const DEFAULT_DRIVERS = [
  {
    id: "ver",
    position: 1,
    code: "VER",
    name: "Max Verstappen",
    team: "Red Bull Racing",
    teamColor: "#3b82f6",
    gap: "LEADER",
    lastLap: "1:28.942",
    compound: "M",
    tyreAge: 14,
    drs: false,
    fastestLap: false,
  },
  {
    id: "nor",
    position: 2,
    code: "NOR",
    name: "Lando Norris",
    team: "McLaren",
    teamColor: "#f97316",
    gap: "+1.184s",
    lastLap: "1:28.615",
    compound: "S",
    tyreAge: 9,
    drs: true,
    fastestLap: true,
  },
  {
    id: "lec",
    position: 3,
    code: "LEC",
    name: "Charles Leclerc",
    team: "Ferrari",
    teamColor: "#ef4444",
    gap: "+3.409s",
    lastLap: "1:29.108",
    compound: "M",
    tyreAge: 16,
    drs: false,
    fastestLap: false,
  },
  {
    id: "ham",
    position: 4,
    code: "HAM",
    name: "Lewis Hamilton",
    team: "Ferrari",
    teamColor: "#ef4444",
    gap: "+5.772s",
    lastLap: "1:29.244",
    compound: "H",
    tyreAge: 21,
    drs: true,
    fastestLap: false,
  },
  {
    id: "rus",
    position: 5,
    code: "RUS",
    name: "George Russell",
    team: "Mercedes",
    teamColor: "#14b8a6",
    gap: "+7.915s",
    lastLap: "1:29.401",
    compound: "M",
    tyreAge: 15,
    drs: false,
    fastestLap: false,
  },
];

function getCompoundStyle(compound) {
  if (compound === "S") return styles.tyreSoft;
  if (compound === "H") return styles.tyreHard;
  return styles.tyreMedium;
}

export default function LiveTimingBoard({
  title = "Live Timing Tower",
  drivers = DEFAULT_DRIVERS,
  selectedDriverId = null,
  onSelectDriver = () => {},
}) {
  return (
    <section className={styles.boardCard} aria-label={title}>
      <div className={styles.boardHeader}>
        <h2 className={styles.boardTitle}>{title}</h2>
        <span className={styles.liveBadge}>
          <span className={styles.liveDot} aria-hidden="true" />
          LIVE
        </span>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.timingTable}>
          <thead>
            <tr className={styles.headRow}>
              <th className={styles.thPos}>POS</th>
              <th className={styles.thDriver}>DRIVER</th>
              <th className={styles.thGap}>INTERVAL</th>
              <th className={styles.thLap}>LAST LAP</th>
              <th className={styles.thTyre}>TYRE</th>
            </tr>
          </thead>

          <tbody>
            {drivers.map((driver) => {
              const isSelected = selectedDriverId === driver.id;

              return (
                <tr
                  key={driver.id}
                  onClick={() => onSelectDriver(driver)}
                  className={`${styles.driverRow} ${
                    isSelected ? styles.selectedRow : ""
                  }`}
                >
                  <td className={styles.tdPos}>
                    <span className={styles.posNumber}>{driver.position}</span>
                  </td>

                  <td className={styles.tdDriver}>
                    <span
                      className={styles.teamBar}
                      style={{ backgroundColor: driver.teamColor }}
                      aria-hidden="true"
                    />
                    <div className={styles.driverMeta}>
                      <div className={styles.driverCodeLine}>
                        <span className={styles.driverCode}>{driver.code}</span>
                        {driver.drs && (
                          <span className={styles.drsTag}>DRS</span>
                        )}
                      </div>
                      <span className={styles.driverName}>{driver.name}</span>
                    </div>
                  </td>

                  <td className={styles.tdGap}>{driver.gap}</td>

                  <td className={styles.tdLap}>
                    <span
                      className={
                        driver.fastestLap ? styles.fastestLap : styles.normalLap
                      }
                    >
                      {driver.lastLap}
                    </span>
                  </td>

                  <td className={styles.tdTyre}>
                    <span
                      className={`${styles.tyreBadge} ${getCompoundStyle(
                        driver.compound,
                      )}`}
                      title={`Compound ${driver.compound} (${driver.tyreAge} laps old)`}
                    >
                      {driver.compound}
                    </span>
                    <span className={styles.tyreAge}>{driver.tyreAge}L</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
