import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          Welo High Tech
        </Link>

        <button
          type="button"
          className={styles.hamburger}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className={styles.hamburgerBar} />
          <span className={styles.hamburgerBar} />
          <span className={styles.hamburgerBar} />
        </button>

        <nav
          id="primary-nav"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
        >
          <ul className={styles.navList}>
            <li>
              <a href="#" className={styles.navLink} onClick={closeMenu}>
                About Us
              </a>
            </li>

            <li className={styles.hasDropdown}>
              <span className={styles.navLinkMuted}>Solutions</span>
              <ul className={styles.dropdown}>
                <li>
                  <NavLink
                    to="/solutions/security-services"
                    className={({ isActive }) =>
                      isActive ? styles.dropdownLinkActive : styles.dropdownLink
                    }
                    onClick={closeMenu}
                  >
                    Security Services
                  </NavLink>
                </li>
                <li>
                  <a href="#" className={styles.dropdownLink} onClick={closeMenu}>
                    Security Monitoring
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.dropdownLink} onClick={closeMenu}>
                    Vulnerability Management
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.dropdownLink} onClick={closeMenu}>
                    Compliance Solutions
                  </a>
                </li>
              </ul>
            </li>

            <li className={styles.hasDropdown}>
              <span className={styles.navLinkMuted}>Industries</span>
              <ul className={styles.dropdown}>
                <li>
                  <a href="#" className={styles.dropdownLink} onClick={closeMenu}>
                    Healthcare
                  </a>
                </li>
                <li>
                  <NavLink
                    to="/industry-overview/financial-services"
                    className={({ isActive }) =>
                      isActive ? styles.dropdownLinkActive : styles.dropdownLink
                    }
                    onClick={closeMenu}
                  >
                    Financial Services
                  </NavLink>
                </li>
                <li>
                  <a href="#" className={styles.dropdownLink} onClick={closeMenu}>
                    Manufacturing
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.dropdownLink} onClick={closeMenu}>
                    Government
                  </a>
                </li>
              </ul>
            </li>

            <li>
              <a href="#" className={styles.navLink} onClick={closeMenu}>
                Hardware
              </a>
            </li>
            <li>
              <NavLink
                to="/resources"
                className={({ isActive }) =>
                  isActive ? styles.navLinkActive : styles.navLink
                }
                onClick={closeMenu}
              >
                Resources
              </NavLink>
            </li>
          </ul>

          <div className={styles.actions}>
            {/* TODO(Agentforce): Wire this control to open the Salesforce Agentforce chat embed once the script is added in index.html */}
            <button type="button" className={styles.chatBadge}>
              💬 Chat with Us
            </button>
            <a href="#cta-start" className={styles.cta} onClick={closeMenu}>
              Start For Free
            </a>
          </div>
        </nav>
      </div>
      {menuOpen ? (
        <button
          type="button"
          className={styles.scrim}
          aria-label="Close menu"
          onClick={closeMenu}
        />
      ) : null}
    </header>
  );
}
