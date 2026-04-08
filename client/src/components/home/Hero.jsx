import { Link } from "react-router-dom";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="cta-start">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Enterprise cybersecurity</p>
        <h1 className={styles.title}>We lo(ve) to keep you protected.</h1>
        <p className={styles.subtitle}>
          Where our business is safeguarding your business.
        </p>
        <p className={styles.lead}>
          In the fast-paced world of cyber threats, Welo works with your
          business to find the perfect solution for your industry to ensure you
          are resilient and prepared to handle any cyber threats that come your
          way.
        </p>
        <div className={styles.actions}>
          <a href="#newsletter" className={styles.primary}>
            Get started
          </a>
          <Link to="/resources" className={styles.secondary}>
            Explore resources
          </Link>
        </div>
      </div>
    </section>
  );
}
