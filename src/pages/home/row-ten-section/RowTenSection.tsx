import React from "react";
import styles from "./RowTenSection.module.css";
import rowtenimg from "../../../assets/images/png/row-ten-img.png";


const RowTenSection: React.FC = () => {
  return (
    <div className={styles.heroContainer}>
      <div className={styles.imageWrapper}>
        <img src={rowtenimg} alt="Care Service" className={styles.heroImage} />
        <div className={styles.imageText}>
          Join thousands already getting <br />
          better care — anytime, anywhere.
        </div>
      </div>

      <div className={styles.content}>
        <h2>
          Start Your Journey with Confidence. <br />
          Get the Care You Deserve or the <br />
          Work You Love.
        </h2>
        <div className={styles.buttons}>
          <button className={styles.primaryButton}>Get the app</button>
          <button className={styles.secondaryButton}>Sign up now</button>
        </div>
      </div>
    </div>
  );
};

export default RowTenSection;
