import styles from "./InnerPage.module.css";

export default function FinancialServices() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Industries</p>
          <h1 className={styles.title}>Financial Services</h1>
          <p className={styles.lead}>
            Cyberattacks on Financial Services companies increase every day. We
            offer solutions tailored for the unique needs of the industry,
            executive briefings on the state of cybersecurity, and literacy
            programs for front-line employees.
          </p>
        </div>
      </section>
      <section className={styles.split}>
        <div className={styles.splitInner}>
          <div className={styles.splitText}>
            <h2 className={styles.h2}>Protect capital, data, and trust</h2>
            <p className={styles.p}>
              From hedge funds to regional banks, Welo helps you reduce fraud
              risk, tighten third-party governance, and demonstrate resilience to
              boards and regulators — with practical roadmaps, not slide decks
              that gather dust.
            </p>
            <a href="#" className={styles.textLink}>
              Download the Financial Services overview
            </a>
          </div>
          <div className={styles.splitImage}>
            <img
              src="/images/financial.jpg"
              alt=""
              className={styles.cover}
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <section className={styles.block}>
        <div className={styles.blockInner}>
          <h2 className={styles.h2}>Featured resources</h2>
          <ul className={styles.resourceList}>
            <li>
              <a href="#">Real Solutions for Hedge Fund Security — webinar</a>
            </li>
            <li>
              <a href="#">State of Cybersecurity in Banking — report</a>
            </li>
            <li>
              <a href="#">Cybersecurity Literacy Training — curriculum sample</a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
