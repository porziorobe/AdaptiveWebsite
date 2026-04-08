import { Link } from "react-router-dom";
import { industries } from "../../data/industries.js";
import styles from "./IndustrySection.module.css";

function FeaturedCta({ featured }) {
  const { href, cta } = featured;
  const className = styles.featureCta;
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {cta}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {cta}
    </a>
  );
}

export default function IndustrySection() {
  return (
    <section className={styles.section} aria-labelledby="industries-heading">
      <div className={styles.inner}>
        <h2 id="industries-heading" className={styles.heading}>
          These industries trust Welo as a service
        </h2>
        <div className={styles.grid}>
          {industries.map((ind) => (
            <article key={ind.id} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.imageWrap}>
                  <img
                    src={ind.image}
                    alt=""
                    className={styles.image}
                    loading="lazy"
                  />
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{ind.name}</h3>
                  <p className={styles.desc}>{ind.description}</p>
                </div>
              </div>
              <div className={styles.featured}>
                <h4 className={styles.featureTitle}>{ind.featured.title}</h4>
                <p className={styles.featureBlurb}>{ind.featured.blurb}</p>
                <FeaturedCta featured={ind.featured} />
              </div>
              <ul className={styles.articles}>
                {ind.articles.map((a) => (
                  <li key={a.title} className={styles.article}>
                    <a href="#" className={styles.articleLink}>
                      <span className={styles.articleTitle}>{a.title}</span>
                      <span className={styles.articleMeta}>
                        <span className={styles.tag}>{a.tag}</span>
                        <time dateTime={a.date}>{a.date}</time>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
