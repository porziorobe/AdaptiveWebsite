import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

const link = (label, href = "#") => (
  <li key={label}>
    <a href={href}>{label}</a>
  </li>
);

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.col}>
          <h3 className={styles.heading}>Product</h3>
          <ul className={styles.list}>
            {link("Platform Overview")}
            {link("Integrations")}
            {link("Agentforce Ready")}
            {link("API & Connectors")}
            {link("Release Notes")}
          </ul>
        </div>
        <div className={styles.col}>
          <h3 className={styles.heading}>Solutions</h3>
          <ul className={styles.list}>
            <li>
              <Link to="/solutions/security-services">Security Services</Link>
            </li>
            {link("Security Monitoring")}
            {link("Vulnerability Management")}
            {link("Compliance Solutions")}
            {link("Managed Detection & Response")}
          </ul>
        </div>
        <div className={styles.col}>
          <h3 className={styles.heading}>Company</h3>
          <ul className={styles.list}>
            {link("About Us")}
            {link("Careers")}
            {link("Newsroom")}
            {link("Partners")}
            {link("Contact")}
            <li>
              <Link to="/resources">Resources</Link>
            </li>
          </ul>
        </div>
        <div className={styles.col}>
          <h3 className={styles.heading}>{"Pricing & Planning"}</h3>
          <ul className={styles.list}>
            {link("Plans & Pricing")}
            {link("ROI Calculator")}
            {link("Request a Quote")}
            {link("Success Services")}
            {link("Onboarding")}
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p className={styles.copy}>
          © 2026 Welo High Tech. Welo is not a real company. This is a demo
          site.
        </p>
      </div>
    </footer>
  );
}
