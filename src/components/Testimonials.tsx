import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section className={styles.testimonialsSection}>
      <div className="container">
        <div className={styles.header} data-aos="fade-up">
          <span className={styles.preTitle}>TESTIMONIALS</span>
          <h2 className="section-title">Students Feedback</h2>
          <div className="highlight-green" style={{width: 100, height: 6, margin: '15px auto 25px auto', borderRadius: 10, background: 'var(--secondary-green)'}}></div>
          <p className="section-subtitle">
            No need to trust our words. See what our global student community <br/> say about us
          </p>
        </div>

        <div className={styles.cardsWrapper}>
          
          {/* Card 1 */}
          <div className={`glass-card ${styles.testiCard}`} data-aos="fade-up" data-aos-delay="200">
            <div className={styles.cardImageWrapper}>
              <div className={styles.imagePlaceholder} style={{ background: 'linear-gradient(to top, #ff7e5f, #feb47b)'}}></div>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.quoteIcon}>"</div>
              <p className={styles.quoteText}>
                What looked like a small patch of purple grass, above five feet square, was moving across the sand in their direction. When it came near enough he perceived that it was not grass; there were no blades, but only purple roots. The roots were revolving.
              </p>
              <div className={styles.userMeta}>
                <div className={styles.avatar}></div>
                <div className={styles.userInfo}>
                  <h4>Sara Scholz</h4>
                  <span>Zosoft</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className={`glass-card ${styles.testiCard}`} data-aos="fade-up" data-aos-delay="400">
            <div className={styles.cardContent} style={{ padding: '40px' }}>
              <div className={styles.quoteIcon}>"</div>
              <p className={styles.quoteText}>
                Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle. By the same illusion which lifts the horizon of the sea to the level of the spectator.
              </p>
              <div className={styles.userMeta} style={{ marginTop: 'auto' }}>
                <div className={styles.avatar} style={{background: '#888'}}></div>
                <div className={styles.userInfo}>
                  <h4>Lisandro Matos</h4>
                  <span>Tech</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
