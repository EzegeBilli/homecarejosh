import styles from "./RowThreeSection.module.css";
import rowthreeimg from "../../../assets/images/png/Rowthreesection.png";

const RowThreeSection = () => {
  return (
    <section className={styles.section_container}>
      <div className="wrapper">
        <div className={styles.img_container}>
          <img src={rowthreeimg} alt="" />
          
        </div>
      </div>
    </section>
  );
};

export default RowThreeSection;
