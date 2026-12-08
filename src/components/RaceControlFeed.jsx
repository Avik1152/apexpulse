import styles from "../css/RaceControlFeed.module.css";

const DEFAULT_MESSAGES = [
  {
    id: "rc-1",
    lap: 38,
    time: "15:42:18",
    category: "DRS",
    severity: "info",
    text: "DRS ENABLED across all designated zones.",
  },
  {
    id: "rc-2",
    lap: 37,
    time: "15:40:54",
    category: "PIT",
    severity: "success",
    text: "NOR (Lando Norris) boxed for fresh Soft tyres (2.1s stop).",
  },
  {
    id: "rc-3",
    lap: 36,
    time: "15:39:11",
    category: "LIMITS",
    severity: "warning",
    text: "TURN 9 TRACK LIMITS — Car 16 (LEC) lap time deleted.",
  },
  {
    id: "rc-4",
    lap: 34,
    time: "15:36:40",
    category: "STEWARDS",
    severity: "alert",
    text: "INCIDENT INVOLVING CARS 44 AND 63 NOTED — UNSAFE RELEASE.",
  },
];

function getSeverityClass(severity) {
  if (severity === "warning") return styles.sevWarning;
  if (severity === "alert") return styles.sevAlert;
  if (severity === "success") return styles.sevSuccess;
  return styles.sevInfo;
}

export default function RaceControlFeed({
  title = "Race Control Feed",
  messages = DEFAULT_MESSAGES,
}) {
  return (
    <section className={styles.feedCard} aria-label={title}>
      <div className={styles.feedHeader}>
        <h2 className={styles.feedTitle}>{title}</h2>
        <span className={styles.countBadge}>{messages.length} Updates</span>
      </div>

      <ul className={styles.messageList}>
        {messages.map((msg) => {
          const sevClass = getSeverityClass(msg.severity);

          return (
            <li key={msg.id} className={`${styles.messageItem} ${sevClass}`}>
              <div className={styles.metaRow}>
                <div className={styles.tagGroup}>
                  <span className={styles.lapTag}>LAP {msg.lap}</span>
                  <span className={styles.categoryTag}>{msg.category}</span>
                </div>
                <span className={styles.timeStamp}>{msg.time}</span>
              </div>

              <p className={styles.messageText}>{msg.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
