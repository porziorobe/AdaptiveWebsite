import { useState } from "react";
import styles from "./Newsletter.module.css";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className={styles.section} id="newsletter" aria-label="Newsletter">
      <div className={styles.inner}>
        <h2 className={styles.title}>Stay up to date as we secure your business</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className={styles.srOnly}>
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Work email"
            className={styles.input}
            disabled={submitted}
          />
          <button type="submit" className={styles.button} disabled={submitted}>
            {submitted ? "You are on the list" : "Subscribe"}
          </button>
        </form>
        {submitted ? (
          <p className={styles.thanks} role="status">
            Thanks — we will keep you posted with security insights and product
            updates.
          </p>
        ) : null}
      </div>
    </section>
  );
}
