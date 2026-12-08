import styles from "../css/FeatureGrid.module.css";

const DEFAULT_FEATURES = [
  {
    id: 1,
    tag: "01",
    title: "Modular UI Architecture",
    description:
      "Clean, reusable components and scoped CSS Modules that keep styling predictable as your app grows.",
  },
  {
    id: 2,
    tag: "02",
    title: "Client-Side Routing",
    description:
      "Instant view switching and section navigation without full-page reloads using React Router.",
  },
  {
    id: 3,
    tag: "03",
    title: "Responsive Layouts",
    description:
      "Fluid grids and spacing tuned so cards, buttons, and typography stay readable across screen sizes.",
  },
];

export default function FeatureGrid({
  heading = "What You Can Build",
  items = DEFAULT_FEATURES,
}) {
  return (
    <section className={styles.featureSection}>
      <div className={styles.featureHeader}>
        <h2 className={styles.featureHeading}>{heading}</h2>
      </div>

      <div className={styles.featureGrid}>
        {items.map((item) => (
          <article key={item.id} className={styles.featureCard}>
            <span className={styles.featureBadge}>{item.tag}</span>
            <h3 className={styles.featureTitle}>{item.title}</h3>
            <p className={styles.featureDescription}>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
