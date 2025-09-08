import React from "react";
import styles from "./RowSevenSection.module.css";
import sevenimg from '../../../assets/images/png/row-seven-img.png';

const RowSevenSection: React.FC = () => {
  return (
    <section className={styles.section}>
      {/* Header */}
      <div className={styles.header}>
        <h2 className={styles.title}>How It Works</h2>
        <p className={styles.subtitle}>
          One platform. Two roles. Choose your path below.
        </p>
        <div className={styles.buttons}>
          <button className={`${styles.button} ${styles.active}`}>For Clients</button>
          <button className={styles.button}>For Health Workers</button>
        </div>
      </div>

      {/* Content grid */}
      {/* <div className={styles.content}> */}
        {/* Left timeline */}
        {/* <div className={styles.timeline}>
          <div className={styles.step}>
            <div className={styles.dot}></div>
            <div>
              <h3 className={styles.stepTitle}>Create Your Account</h3>
              <p className={styles.stepText}>
                Sign up and provide your location, medical history, and care preferences.
              </p>
            </div>
          </div>

          <div className={styles.step}>
            <div className={styles.dot}></div>
            <div>
              <h3 className={styles.stepTitle}>Get Matched Instantly</h3>
              <p className={styles.stepText}>
                The system recommends caregivers based on your needs, language, and schedule.
              </p>
            </div>
          </div>

          <div className={styles.step}>
            <div className={styles.dot}></div>
            <div>
              <h3 className={styles.stepTitle}>Receive & Review Care</h3>
              <p className={styles.stepText}>
                Track visits in real time, message your caregiver, and pay securely from your dashboard.
              </p>
            </div>
          </div>
        </div> */}

        {/* Right full-image placeholder (phone + dropdown + UI all as one image) */}
        <div className={styles.imagePlaceholder}>
          {/* Swap with real image later */}
          <img src={sevenimg} alt="" />
        </div>
      {/* </div> */}
    </section>
  );
};

export default RowSevenSection;
