import styles from "../css/StatsStrip.module.css";

const DEFAULT_STATS = [
  { id: "1", value: "12+", label: "React & Vite Modules Built" },
  { id: "2", value: "100%", label: "CSS Module Scoped Styles" },
  { id: "3", value: "3", label: "Core Breakpoints Tuned" },
  { id: "4", value: "< 50ms", label: "Client-Side Route Switch" },
];

export default function StatsStrip({ stats = DEFAULT_STATS }) {
  return (
    <section className={styles.statsSection} aria-label="Key highlights">
      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.id} className={styles.statItem}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
