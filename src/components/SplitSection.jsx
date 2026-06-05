import styles from './SplitSection.module.css';

/**
 * Reusable two-column split section.
 * Props:
 *  - imageUrl: string
 *  - imageAlt: string
 *  - imagePosition: 'left' | 'right'
 *  - headline: ReactNode
 *  - body: string
 *  - readMoreHref: string
 *  - bgColor: string (optional override)
 */
export default function SplitSection({
  imageUrl,
  imageAlt = '',
  imagePosition = 'right',
  headline,
  body,
  readMoreHref = '#',
  bgColor,
}) {
  const imageFirst = imagePosition === 'left';

  return (
    <section
      className={styles.section}
      style={bgColor ? { background: bgColor } : undefined}
    >
      <div className={`${styles.inner} container`}>
        {/* Image column */}
        <div
          className={`${styles.imageCol} ${imageFirst ? styles.orderFirst : styles.orderLast}`}
        >
          {/* Decorative frame behind image */}
          <div
            className={`${styles.frame} ${imageFirst ? styles.frameLeft : styles.frameRight}`}
            aria-hidden="true"
          />
          {/* Red triangles */}
          <div className={`${styles.triangle} ${styles.triangleLg} ${imageFirst ? styles.triTopRight : styles.triTopLeft}`} aria-hidden="true" />
          <div className={`${styles.triangle} ${styles.triangleSm} ${imageFirst ? styles.triBotRight : styles.triBotLeft}`} aria-hidden="true" />

          <img
            src={imageUrl}
            alt={imageAlt}
            className={styles.image}
            loading="lazy"
          />
        </div>

        {/* Text column */}
        <div className={`${styles.textCol} ${imageFirst ? styles.orderLast : styles.orderFirst}`}>
          <h2 className={styles.headline}>{headline}</h2>
          <p className={styles.body}>{body}</p>
          <a href={readMoreHref} className={styles.readMore}>
            Read more
            <span className={styles.arrow} aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
