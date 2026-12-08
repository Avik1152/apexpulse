import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import styles from "../css/DashboardSidebar.module.css";

const DEFAULT_MENU_ITEMS = [
  { label: "Live Pit Wall", to: "/dashboard", tag: "LIVE" },
  { label: "Drivers & Standings", to: "/drivers" },
  { label: "Constructors", to: "/constructors" },
  { label: "Race Calendar", to: "/calendar" },
  { label: "Circuit Info", to: "/circuits" },
  { label: "Home", to: "/" },
];

export default function DashboardSidebar({ menuItems = DEFAULT_MENU_ITEMS }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={styles.menuToggleBtn}
        aria-expanded={isOpen}
        aria-controls="apexpulse-sidebar"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        <span className={styles.hamburgerIcon} aria-hidden="true">
          <span />
          <span />
          <span />
          <span className={styles.menuBtnText}></span>
        </span>
      </button>

      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        id="apexpulse-sidebar"
        className={`${styles.sidebarDrawer} ${isOpen ? styles.drawerOpen : ""}`}
        aria-label="Dashboard pages navigation"
      >
        <div className={styles.drawerHeader}>
          <BrandLogo />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className={styles.closeBtn}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <nav className={styles.navSection}>
          <span className={styles.sectionLabel}>RACE CONTROL PAGES</span>
          <ul className={styles.navList}>
            {menuItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.activeItem : ""}`
                  }
                >
                  <span>{item.label}</span>
                  {item.tag && (
                    <span className={styles.itemTag}>{item.tag}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.drawerFooter}>
          <span className={styles.footerNote}>ApexPulse Telemetry v1.0</span>
        </div>
      </aside>
    </>
  );
}
