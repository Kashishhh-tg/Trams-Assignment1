import styles from './Services.module.css';

const SERVICES = [
  {
    id: 1,
    label: 'Office of multiple\ninterest content',
    title: 'Collaborative & partnership',
    href: '#',
  },
  {
    id: 2,
    label: 'The hanger US Air force\ndigital experimental',
    title: 'We talk about our weight',
    href: '#',
  },
  {
    id: 3,
    label: 'Delta faucet content,\nsocial, digital',
    title: 'Piloting digital confidence',
    href: '#',
  },
];

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className={`${styles.inner} container`}>
        {/* Heading row */}
        <div className={styles.headingRow}>
          <h2 className={styles.heading}>
            What we can<br />
            <span className={styles.underlineYellow}>offer</span> you!
          </h2>

          {/* Decorative pink squiggle */}
          <svg
            className={styles.squiggle}
            viewBox="0 0 160 70"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 58 Q40 8 80 36 Q116 62 148 18"
              stroke="#f4b8c8"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>

        {/* Service rows */}
        <ul className={styles.list} role="list">
          {SERVICES.map((service) => (
            <li key={service.id}>
              <a href={service.href} className={styles.row}>
                {/* Left: small label */}
                <span className={styles.label}>{service.label}</span>

                {/* Center: main title */}
                <span className={styles.title}>{service.title}</span>

                {/* Right: arrow */}
                <span className={styles.arrowWrap} aria-hidden="true">
                  <span className={styles.arrow}>→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
