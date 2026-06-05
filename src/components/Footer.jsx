import styles from './Footer.module.css';

const FOOTER_COLUMNS = [
  {
    heading: 'Company',
    links: ['Home', 'Studio', 'Services', 'Blog'],
  },
  {
    heading: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
  },
  {
    heading: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
  },
  {
    heading: 'Contact',
    items: [
      '14986 Fulton info, STE',
      '20 Chicago, IL 63847',
      '(223) 456789000',
      'info@elementum.com',
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        {/* Columns */}
        <div className={styles.columns}>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className={styles.col}>
              <h3 className={styles.colHeading}>{col.heading}</h3>
              {col.links
                ? col.links.map((link) => (
                    <a key={link} href="#" className={styles.colLink}>
                      {link}
                    </a>
                  ))
                : col.items.map((item, i) => (
                    <p key={i} className={styles.colItem}>{item}</p>
                  ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <span className={styles.logoText}>Elementum</span>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Elementum. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
