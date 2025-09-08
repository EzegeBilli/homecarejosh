import styles from "./RowEightSection.module.css";
import roweightimg from "../../../assets/images/png/row-eight-section-img.png";

const RowThreeSection = () => {
  return (
    <section className={styles.section_container}>
      <div className="wrapper">
        <div className={styles.img_container}>
          <img src={roweightimg} alt="" />
          
        </div>
      </div>
    </section>
  );
};

export default RowThreeSection;
