import styles from './Hero.module.css';
import { Search, ChevronDown, ArrowRight, Code, Award, GraduationCap, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        
        {/* Left Content */}
        <div className={styles.heroContent} data-aos="fade-right" data-aos-delay="200">
          <h1 className={styles.title}>
            Build Your Skills With Flexible <span className="highlight-green">Online</span> Courses
          </h1>
          <p className={styles.subtitle}>
            Start learning from our highly experienced mentors from all over the world to build your digital career.
          </p>

          <div className={styles.searchBar}>
            <Search className={styles.searchIcon} size={20} />
            <input type="text" placeholder="Search Course Here" className={styles.searchInput} />
            <div className={styles.categoryDropdown}>
              Categories <ChevronDown size={16} />
            </div>
            <button className={styles.searchButton}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Right Content / Graphics */}
        <div className={styles.heroGraphics} data-aos="fade-left" data-aos-delay="400">
          <div className={`${styles.imageWrapper}`}>
             {/* Using a placeholder visual since we don't have the original image */}
            <div className={styles.personMock}>
               <div className={styles.personSilhouette}></div>
            </div>

            {/* Floating Badges */}
            <div className={`${styles.badge} ${styles.badgeCode} floating`} style={{ animationDelay: '0s' }}>
              <Code size={20} />
            </div>

            <div className={`${styles.badge} ${styles.badgeMentor} glass-card floating`} style={{ animationDelay: '1s' }}>
              <span className={styles.mentorText}>Experienced Mentor</span>
              <div className={styles.avatars}>
                <div className={styles.avatar}></div>
                <div className={styles.avatar}></div>
                <div className={styles.avatar}></div>
                <span className={styles.avatarText}>30+</span>
              </div>
            </div>

            <div className={`${styles.badge} ${styles.badgeGrad} floating`} style={{ animationDelay: '2s' }}>
              <GraduationCap size={20} />
            </div>

            <div className={`${styles.badge} ${styles.badgeChart} glass-card floating`} style={{ animationDelay: '1.5s' }}>
              <TrendingUp size={30} color="#FF6B52" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
