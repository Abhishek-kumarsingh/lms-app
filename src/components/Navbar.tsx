import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar} data-aos="fade-down" data-aos-duration="1000">
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>Z</div>
          <span className={styles.logoText}>ZaiLearn</span>
        </div>
        
        <ul className={styles.navLinks}>
          <li><a href="#" className={styles.active}>Home</a></li>
          <li><a href="#">Courses</a></li>
          <li><a href="#">Reviews</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact Us</a></li>
        </ul>

        <div className={styles.authButtons}>
          <a href="#" className={styles.signIn}>Sign in</a>
          <button className="btn-primary">Sign Up</button>
        </div>
      </div>
    </nav>
  );
}
