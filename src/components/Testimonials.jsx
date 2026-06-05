import styles from './Testimonials.module.css';

// Floating avatars around the card
const FLOATING_AVATARS = [
  { src: 'https://randomuser.me/api/portraits/men/32.jpg',   pos: { top: '8%',  left: '4%'  }, size: 52 },
  { src: 'https://randomuser.me/api/portraits/women/22.jpg', pos: { top: '42%', left: '1%'  }, size: 44 },
  { src: 'https://randomuser.me/api/portraits/men/76.jpg',   pos: { top: '74%', left: '6%'  }, size: 48 },
  { src: 'https://randomuser.me/api/portraits/women/44.jpg', pos: { top: '8%',  right: '4%' }, size: 52 },
  { src: 'https://randomuser.me/api/portraits/men/55.jpg',   pos: { top: '40%', right: '1%' }, size: 44 },
  { src: 'https://randomuser.me/api/portraits/men/12.jpg',   pos: { top: '72%', right: '6%' }, size: 56 },
];

// Active / larger central avatar
const CENTRAL_AVATAR = {
  src: 'https://randomuser.me/api/portraits/men/41.jpg',
  name: 'Rohan M.',
  role: 'CEO, TechVenture',
};

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className={`${styles.inner} container`}>
        {/* Heading */}
        <h2 className={styles.heading}>
          What our customer<br />
          says{' '}
          <span className={styles.underline}>About Us</span>
        </h2>

        {/* Card + avatars area */}
        <div className={styles.stage}>
          {/* Floating avatars */}
          {FLOATING_AVATARS.map((av, i) => (
            <img
              key={i}
              src={av.src}
              alt=""
              aria-hidden="true"
              className={styles.floatingAvatar}
              style={{
                ...av.pos,
                width:  av.size,
                height: av.size,
              }}
              loading="lazy"
            />
          ))}

          {/* Central large avatar + quote card */}
          <div className={styles.cardWrap}>
            <img
              src={CENTRAL_AVATAR.src}
              alt={CENTRAL_AVATAR.name}
              className={styles.centralAvatar}
              loading="lazy"
            />
            <div className={styles.card}>
              <span className={styles.quoteOpen}>&ldquo;</span>
              <p className={styles.quoteText}>
                Elementum delivered the site within the timeline as they requested. In the end,
                the client found a 50% increase in traffic within days since its launch. They also
                had an impressive ability to use technologies that the company hadn&apos;t used,
                which have also proved to be easy to use and reliable.
              </p>
              <span className={styles.quoteClose}>&rdquo;</span>
              <div className={styles.author}>
                <span className={styles.authorName}>{CENTRAL_AVATAR.name}</span>
                <span className={styles.authorRole}>{CENTRAL_AVATAR.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
