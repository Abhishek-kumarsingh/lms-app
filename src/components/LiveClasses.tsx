import styles from './LiveClasses.module.css';

export default function LiveClasses() {
  return (
    <section className={styles.liveClassesSection}>
      <div className={`container ${styles.liveContainer}`}>
        
        <div className={styles.header} data-aos="fade-up">
          <h2 className="section-title">
            Live classes with instructor & <br /> live Interactions
          </h2>
          <p className="section-subtitle">
            Our Live classes allow you to interact with the instructors through live
            videos, white board sessions. Coaching on the meaning of each topic 
            with live examples.
          </p>
        </div>

        <div className={styles.mockupWrapper} data-aos="zoom-in" data-aos-delay="200">
          <div className={styles.laptopMockup}>
            <div className={styles.screen}>
              {/* Outer screen UI simulating a video call */}
              <div className={styles.videoPlayer}>
                {/* Person playing video */}
                <div className={styles.personVideo}></div>
                
                {/* Overlay floating parts */}
                <div className={`${styles.liveChat} glass-card floating`} style={{ animationDelay: '0s' }}>
                  <div className={styles.chatHeader}>Live Chat</div>
                  <div className={styles.chatBody}>
                     <div className={styles.chatLine}><div className={styles.chatAvatar}></div><div className={styles.chatText}><span>John</span>Please send me the pdf</div></div>
                     <div className={styles.chatLine}><div className={styles.chatAvatar}></div><div className={styles.chatText}><span>James</span>I have it on google div</div></div>
                  </div>
                  <div className={styles.chatInput}>
                    <input type="text" placeholder="Write a message" />
                    <button className={styles.sendIcon}>&rarr;</button>
                  </div>
                </div>

                <div className={`${styles.studentsJoined} glass-card floating`} style={{ animationDelay: '1s' }}>
                  <div className={styles.avatars}>
                    <div className={styles.avatar}></div>
                    <div className={styles.avatar}></div>
                    <div className={styles.avatar}></div>
                    <div className={styles.avatar}></div>
                    <div className={styles.moreAvatar}>+120</div>
                  </div>
                  <div className={styles.joinedText}>Students Joined</div>
                </div>

                <div className={`${styles.commentToast} glass-card floating`} style={{ animationDelay: '2s' }}>
                  <div className={styles.toastAvatar}></div>
                  <div className={styles.toastContent}>
                    <div className={styles.toastQuestion}>Didn't understand point 1</div>
                    <div className={styles.toastReply}>Ok. I will explain again</div>
                  </div>
                </div>

              </div>
            </div>
            <div className={styles.laptopBase}></div>
          </div>
        </div>

      </div>
    </section>
  );
}
