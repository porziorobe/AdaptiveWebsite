import styles from "./TrustBanner.module.css";

const PARDOT_URL =
  "https://go.demo.pardot.com/l/374633/2022-06-21/t8lwn";

export default function TrustBanner() {
  return (
    <section className={styles.section} aria-label="Try Welo">
      <div className={styles.inner}>
        <h2 className={styles.title}>Your trust, in Welo.</h2>
        <a
          href={PARDOT_URL}
          className={styles.cta}
          target="_blank"
          rel="noopener noreferrer"
        >
          Try Out Welo For Free
        </a>
      </div>
    </section>
  );
}
