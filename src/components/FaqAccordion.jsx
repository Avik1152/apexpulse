import { useState } from "react";
import styles from "../css/FaqAccordion.module.css";

const DEFAULT_FAQS = [
  {
    id: "faq-1",
    question: "How does client-side routing work in this app?",
    answer:
      "React Router matches the current URL path in the browser to a <Route> in App.jsx and renders that page component without reloading the whole page.",
  },
  {
    id: "faq-2",
    question: "Why use CSS Modules instead of plain global CSS files?",
    answer:
      "CSS Modules scope class names locally to each component using styles.[classname], preventing accidental style clashes as your project grows.",
  },
  {
    id: "faq-3",
    question: "Can I pass custom questions and answers into FaqAccordion?",
    answer:
      "Yes. Pass an items array with id, question, and answer properties as a prop whenever you render <FaqAccordion items={customFaqs} />.",
  },
];

export default function FaqAccordion({
  heading = "Frequently Asked Questions",
  items = DEFAULT_FAQS,
}) {
  const [openIds, setOpenIds] = useState([]);

  function handleToggle(id) {
    setOpenIds((prevOpenIds) =>
      prevOpenIds.includes(id)
        ? prevOpenIds.filter((openId) => openId !== id)
        : [...prevOpenIds, id],
    );
  }

  function handleExpandAll() {
    setOpenIds(items.map((item) => item.id));
  }

  function handleCollapseAll() {
    setOpenIds([]);
  }

  const allExpanded = items.length > 0 && openIds.length === items.length;
  const noneExpanded = openIds.length === 0;

  return (
    <section className={styles.faqSection} aria-label={heading}>
      <div className={styles.faqContainer}>
        <div className={styles.faqHeader}>
          <h2 className={styles.faqHeading}>{heading}</h2>

          <div className={styles.faqControls}>
            <button
              type="button"
              onClick={handleExpandAll}
              disabled={allExpanded}
              className={styles.controlBtn}
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={handleCollapseAll}
              disabled={noneExpanded}
              className={styles.controlBtn}
            >
              Collapse All
            </button>
          </div>
        </div>

        <div className={styles.faqList}>
          {items.map((item) => {
            const isOpen = openIds.includes(item.id);

            return (
              <div
                key={item.id}
                className={`${styles.faqItem} ${isOpen ? styles.open : ""}`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  className={styles.faqTrigger}
                >
                  <span className={styles.faqQuestion}>{item.question}</span>
                  <span className={styles.faqIcon} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className={styles.faqPanel}>
                    <p className={styles.faqAnswer}>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
