import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        
        {/* Brand Column */}
        <div className={styles.brandCol} data-aos="fade-up" data-aos-delay="100">
          <div className={styles.logo}>
            <div className={styles.logoIcon}>Z</div>
            <span className={styles.logoText}>ZaiLearn</span>
          </div>
          <p className={styles.desc}>
            E-learn is an online learning platform which has 100+ instructors and 500m students over the world.
          </p>
          <div className={styles.subscribeBox}>
            <input type="email" placeholder="john@gmail.com" />
            <button className="btn-primary" style={{padding: '8px 16px', fontSize: '0.8rem'}}>Subscribe</button>
          </div>
          <div className={styles.socials}>
            <a href="#">O</a>
            <a href="#">V</a>
            <a href="#">t</a>
            <a href="#">Y</a>
          </div>
        </div>

        {/* Links Grid */}
        <div className={styles.linksWrapper}>
          <div className={styles.linkGroup} data-aos="fade-up" data-aos-delay="200">
            <h4>Categories</h4>
            <ul>
              <li><a href="#">App Develop</a></li>
              <li><a href="#">Front-End Develop</a></li>
              <li><a href="#">Web Design</a></li>
              <li><a href="#">UI/UX Design</a></li>
              <li><a href="#">Programming</a></li>
            </ul>
          </div>
          
          <div className={styles.linkGroup} data-aos="fade-up" data-aos-delay="300">
            <h4>Platform</h4>
            <ul>
              <li><a href="#">Browse Courses</a></li>
              <li><a href="#">Role IQ</a></li>
              <li><a href="#">Skill IQ</a></li>
              <li><a href="#">Our Interns</a></li>
              <li><a href="#">Our Instructors</a></li>
            </ul>
          </div>

          <div className={styles.linkGroup} data-aos="fade-up" data-aos-delay="400">
            <h4>Community</h4>
            <ul>
              <li><a href="#">Events</a></li>
              <li><a href="#">Blogs</a></li>
              <li><a href="#">Forums</a></li>
              <li><a href="#">Podcast</a></li>
              <li><a href="#">Workshop</a></li>
            </ul>
          </div>
        </div>

      </div>

      <div className="container">
        <div className={styles.copyright}>
          <p>2021 | All rights reserved by zainiklab</p>
          <div className={styles.bottomLinks}>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Copyright</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
