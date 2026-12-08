// import React from 'react';
import styles from "../css/ParaCard.module.css";

export default function ParaCard({
  title,
  paragraph,
  buttonText,
  onButtonClick,
}) {
  title = title || "Live Timing Meets Deep Motorsport Insights";
  paragraph =
    "Go beyond the standard scoreboard with real-time lap intervals, live car telemetry, and tyre degradation tracking. From qualifying pace to pit-wall strategy calls, get every critical data point from the track delivered in one clean, responsive dashboard.";
  buttonText = buttonText || "Click Me";
  onButtonClick = onButtonClick || (() => {});
  return (
    <>
      <div className={styles.paracardcontainer}>
        {title && <h2 className={styles.paracardtitle}>{title}</h2>}
        <p className={styles.paracardtext}>{paragraph}</p>
        {buttonText && (
          <button
            type="button"
            className={styles.paracardbutton}
            onClick={onButtonClick}
          >
            {buttonText}
          </button>
        )}
      </div>
    </>
  );
}
