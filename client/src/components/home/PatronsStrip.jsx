import styles from "./PatronsStrip.module.css";

const patrons = [
  { name: "Makana Health", abbr: "MH" },
  { name: "Palonia", abbr: "P" },
  { name: "Cumulus", abbr: "C" },
  { name: "Badger", abbr: "B" },
];

export default function PatronsStrip() {
  return (
    <section className={styles.section} aria-label="Trusted organizations">
      <div className={styles.inner}>
        <h2 className={styles.title}>Our amazing patrons</h2>
        <p className={styles.sub}>
          Trusted by brands like Makana Health, Palonia, Cumulus, and Badger.
        </p>
        <ul className={styles.logos}>
          {patrons.map((p) => (
            <li key={p.name} className={styles.bubble}>
              <span className={styles.bubbleAbbr} aria-hidden>
                {p.abbr}
              </span>
              <span className={styles.bubbleName}>{p.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
