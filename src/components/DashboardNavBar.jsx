import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import DashboardSidebar from "./DashboardSidebar";
import LiveToggleButton from "./LiveToggleButton";
import ResetSessionButton from "./ResetSessionButton";
import styles from "../css/DashboardNavBar.module.css";

export default function DashboardNavBar({
  isLive = true,
  onToggleLive = () => {},
  onResetSession = () => {},
}) {
  return (
    <header className={styles.dashNav}>
      <div className={styles.brandGroup}>
        <DashboardSidebar />
        <Link to="/" className={styles.brandLink} aria-label="ApexPulse Home">
          <BrandLogo />
        </Link>
        <span className={styles.badge}>PIT WALL</span>
      </div>

      <div className={styles.actionsGroup}>
        {/* <Link to="/" className={styles.homeLink}>
          Home
        </Link> */}
        <LiveToggleButton isLive={isLive} onToggle={onToggleLive} />
        <ResetSessionButton onReset={onResetSession} />
      </div>
    </header>
  );
}
