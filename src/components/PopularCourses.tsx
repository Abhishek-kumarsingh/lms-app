import styles from './PopularCourses.module.css';

const COURSES = [
  {
    id: 1,
    category: "Design",
    level: "Intermediate",
    title: "Adobe Illustrator Beginner to advance level",
    author: "David John",
    price: 90,
    rating: 4,
    color: "#ff3b5c"
  },
  {
    id: 2,
    category: "Photography & Video",
    level: "Intermediate",
    title: "Content Creation and Editing for Instagram Stories",
    author: "Artin Crosese",
    price: 150,
    rating: 5,
    color: "#4a3b8c"
  },
  {
    id: 3,
    category: "3D Design",
    level: "High",
    title: "Learning Maxon Cinema 4D - A Beginners Training Course",
    author: "Jonathon Doe",
    price: 200,
    rating: 3,
    color: "#ffd6cc"
  }
];

export default function PopularCourses() {
  return (
    <section className={styles.coursesSection}>
      <div className="container">
        <div className={styles.header} data-aos="fade-up">
          <span className={styles.preTitle}>YOU MAY LIKE</span>
          <h2 className="section-title">Popular Courses</h2>
          <p className="section-subtitle">
            Heres the list of trending courses ever on ZaiLearn. Choose your<br/> favorite courses from the list
          </p>
        </div>

        <div className={styles.courseGrid}>
          {COURSES.map((course, index) => (
            <div 
              key={course.id} 
              className={`glass-card ${styles.courseCard}`}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div 
                className={styles.thumbnail} 
                style={{ backgroundColor: course.color }}
              ></div>
              <div className={styles.cardBody}>
                <div className={styles.tags}>
                  <span className={styles.category}>{course.category}</span>
                  <span className={styles.level}>
                    <span className={styles.levelIcon}></span> {course.level}
                  </span>
                </div>
                
                <h3 className={styles.courseTitle}>{course.title}</h3>
                
                <div className={styles.metaRow}>
                  <div className={styles.author}>
                    <div className={styles.authorAvatar}></div>
                    <span>By {course.author}</span>
                  </div>
                  <div className={styles.price}>${course.price}</div>
                </div>

                <div className={styles.footerRow}>
                  <div className={styles.rating}>
                    {'★'.repeat(course.rating)}
                    <span className={styles.starEmpty}>{'★'.repeat(5 - course.rating)}</span>
                  </div>
                  <button className="btn-outline">Buy Now &rarr;</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewAllWrapper} data-aos="fade-up" data-aos-delay="500">
          <a href="#" className={styles.viewAllBtn}>View All <span>v</span></a>
        </div>
      </div>
    </section>
  );
}
