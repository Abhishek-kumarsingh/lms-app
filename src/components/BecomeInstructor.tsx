import styles from './BecomeInstructor.module.css';

export default function BecomeInstructor() {
  return (
    <section className={styles.instructorSection}>
      <div className="container" data-aos="zoom-in" data-aos-duration="1000">
        <div className={styles.ctaBox}>
          
          <div className={styles.content}>
            <h2 className={styles.title}>Want To Become An <br /> Instructor?</h2>
            <p className={styles.subtitle}>Help people learn, grow and achieve more in life?</p>
            <button className="btn-primary" style={{marginTop: 20}}>Apply Now</button>
          </div>

          <div className={styles.graphics}>
             {/* We use a placeholder character silhouette */}
             <div className={styles.characterMock}></div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
