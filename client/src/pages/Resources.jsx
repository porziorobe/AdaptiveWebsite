import { Link } from "react-router-dom";
import styles from "./Resources.module.css";

const items = [
  {
    title: "Security Services overview",
    type: "Brief",
    date: "Mar 18, 2026",
    href: "/solutions/security-services",
  },
  {
    title: "Financial Services threat landscape",
    type: "Report",
    date: "Mar 1, 2026",
    href: "/industry-overview/financial-services",
  },
  {
    title: "Webinar: Manufacturing resilience",
    type: "Event",
    date: "Feb 24, 2026",
    href: "#",
  },
  {
    title: "Compliance checklist template",
    type: "Template",
    date: "Feb 9, 2026",
    href: "#",
  },
  {
    title: "Government zero trust primer",
    type: "Guide",
    date: "Jan 30, 2026",
    href: "#",
  },
  {
    title: "Customer story: securing hybrid cloud",
    type: "Story",
    date: "Jan 12, 2026",
    href: "#",
  },
];

export default function Resources() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.title}>Resources</h1>
          <p className={styles.lead}>
            Webinars, guides, and practical tools to help your teams move faster
            — with less guesswork.
          </p>
        </div>
      </section>
      <section className={styles.gridSection}>
        <div className={styles.gridInner}>
          <ul className={styles.grid}>
            {items.map((item) => {
              const Card = item.href.startsWith("/") ? Link : "a";
              const props =
                item.href.startsWith("/")
                  ? { to: item.href }
                  : { href: item.href };
              return (
                <li key={item.title}>
                  <Card className={styles.card} {...props}>
                    <span className={styles.type}>{item.type}</span>
                    <span className={styles.cardTitle}>{item.title}</span>
                    <time className={styles.date} dateTime={item.date}>
                      {item.date}
                    </time>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
