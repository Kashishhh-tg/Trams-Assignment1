import styles from './Newsletter.module.css';

export default function Newsletter() {
  return (
    <section className={styles.section}>
      {/* Purple leaf accent */}
      <div className={styles.leafShape} aria-hidden="true" />

      {/* Decorative squiggle */}
      <svg className={styles.squiggle} viewBox="0 0 100 44" fill="none" aria-hidden="true">
        <path
          d="M6 34 Q24 8 44 24 Q62 40 80 14"
          stroke="var(--color-accent-red)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <div className={`${styles.inner} container`}>
        <h2 className={styles.heading}>
          Subscribe to<br />our newsletter
        </h2>
        <p className={styles.subtext}>
          To make your stay special and even more memorable
        </p>
        <button className={styles.btn} type="button">
          Subscribe Now
        </button>
      </div>
    </section>
  );
}
