// import React from 'react';
import { Link } from "react-router-dom";
import styles from "../css/Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className={styles.footercontainer}>
        <div className={styles.footercontent}>
          <div className={styles.footerbrand}>
            <h3>ApexPulse</h3>
            <p>
              Building high-performance web experiences with modern React
              patterns.
            </p>
          </div>

          <div className={styles.footerlinksgroup}>
            <div className={styles.footerColumn}>
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/#about">About Us</Link>
                </li>
                <li>
                  <Link to="/#services">Services</Link>
                </li>
                <li>
                  <Link to="/#contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className={styles.footerColumn}>
              <h4>Resources</h4>
              <ul>
                <li>
                  <Link to="/#docs">Documentation</Link>
                </li>
                <li>
                  <Link to="/#privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/#terms">Terms of Service</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} ApexPulse. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
