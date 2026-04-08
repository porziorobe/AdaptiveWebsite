import styles from "./InnerPage.module.css";

export default function SecurityServices() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Solutions</p>
          <h1 className={styles.title}>Security Services</h1>
          <p className={styles.lead}>
            End-to-end advisory, implementation, and managed services built for
            enterprises that need predictable outcomes and clear accountability.
          </p>
          <a href="#contact" className={styles.cta}>
            Talk to an expert
          </a>
        </div>
      </section>
      <section className={styles.block} id="contact">
        <div className={styles.blockInner}>
          <h2 className={styles.h2}>What we deliver</h2>
          <ul className={styles.list}>
            <li>
              <strong>Assess & plan</strong> — Baseline your posture, map
              critical assets, and prioritize remediation with executive-ready
              reporting.
            </li>
            <li>
              <strong>Implement & harden</strong> — Deploy controls across
              identity, endpoint, cloud, and network with runbooks your teams can
              operate.
            </li>
            <li>
              <strong>Operate & improve</strong> — 24/7 monitoring options,
              tabletop exercises, and continuous tuning as threats evolve.
            </li>
          </ul>
        </div>
      </section>
      <section className={styles.blockAlt}>
        <div className={styles.blockInner}>
          <h2 className={styles.h2}>Built for regulated environments</h2>
          <p className={styles.p}>
            Whether you are modernizing legacy systems or scaling a cloud-first
            program, Welo aligns delivery to your compliance obligations — without
            slowing down product teams.
          </p>
        </div>
      </section>
    </div>
  );
}
