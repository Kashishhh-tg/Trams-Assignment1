import styles from './Hero.module.css';

// Avatar images using UI Faces / unavatar
const AVATARS = [
  { src: 'https://randomuser.me/api/portraits/men/32.jpg',   size: 'md', offset: 0  },
  { src: 'https://randomuser.me/api/portraits/men/45.jpg',   size: 'lg', offset: -8 },
  { src: 'https://randomuser.me/api/portraits/women/44.jpg', size: 'md', offset: 0  },
  { src: 'https://randomuser.me/api/portraits/men/12.jpg',   size: 'xl', offset: -16},
  { src: 'https://randomuser.me/api/portraits/men/76.jpg',   size: 'md', offset: 0  },
  { src: 'https://randomuser.me/api/portraits/women/68.jpg', size: 'lg', offset: -8 },
  { src: 'https://randomuser.me/api/portraits/men/55.jpg',   size: 'md', offset: 0  },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      {/* Decorative purple teardrop shape */}
      <div className={styles.purpleShape} aria-hidden="true" />

      <div className={`${styles.inner} container`}>
        {/* Badge */}
        <div className={styles.badgeRow}>
          <span className={styles.badge}>Vith Hackie</span>
        </div>

        {/* Headline */}
        <h1 className={styles.headline}>
          The thinkers and<br />
          doers were{' '}
          <em className={styles.highlightRed}>changing</em>
          <br />
          the status{' '}
          <mark className={styles.highlightGreen}>Quo</mark>{' '}
          with
        </h1>

        {/* Subtext */}
        <p className={styles.subtext}>
          We are a team of strategists, designers, communicators, researchers. Together,
          we believe that progress only happens when you refuse to play things safe.
        </p>

        {/* Avatars */}
        <div className={styles.avatarRow} role="img" aria-label="Team members">
          {AVATARS.map((avatar, i) => (
            <img
              key={i}
              src={avatar.src}
              alt=""
              className={`${styles.avatar} ${styles[`avatar--${avatar.size}`]}`}
              style={{ marginBottom: `${Math.abs(avatar.offset)}px` }}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
