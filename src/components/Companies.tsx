import styles from './Companies.module.css';

export default function Companies() {
  return (
    <section className={styles.companiesSection} data-aos="fade-up" data-aos-duration="800">
      <div className={`container ${styles.companiesContainer}`}>
        <h3 className={styles.companiesTitle}>
          Over 100+ company <br /> trusted us
        </h3>
        <div className={styles.logos}>
          {/* We use basic SVG text shapes or icons as placeholders for brand logos */}
          <div className={`${styles.logo} ${styles.google}`}>Google</div>
          <div className={`${styles.logo} ${styles.slack}`}># slack</div>
          <div className={`${styles.logo} ${styles.grab}`}>Grab</div>
          <div className={`${styles.logo} ${styles.udemy}`}>Udemy</div>
          <div className={`${styles.logo} ${styles.harvard}`}>HARVARD<br/><span>UNIVERSITY</span></div>
        </div>
      </div>
    </section>
  );
}
