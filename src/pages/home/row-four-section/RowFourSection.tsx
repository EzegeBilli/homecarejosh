import styles from "./RowFourSection.module.css";
import fourimg1 from "../../../assets/images/png/row-four-img/verified-img.png";
import fourimg2 from "../../../assets/images/png/row-four-img/seamless-img.png";
import fourimg3 from "../../../assets/images/png/row-four-img/hassle-img.png";
import fourimg4 from "../../../assets/images/png/row-four-img/real-time-img.png";
// import threimg2 from "../../../assets/images/png/row-three-img/utility-img.png";
// import threimg3 from "../../../assets/images/png/row-three-img/event-calender-img.png";
// import threimg4 from "../../../assets/images/png/row-three-img/emergency-img.png";
//import threimg5 from "../../../assets/images/png/row-three-img/resident-img.png";
//import threimg6 from "../../../assets/images/png/row-three-img/vendor-img.png";

const RowThreeSection = () => {
  return (
    <section className={styles.section_container}>
      <div className="wrapper">
       <div className={styles.section_title}> 
        <h2 >
           Designed for Care. Built for You. 
        </h2>
       <p>Whether you’re booking support or delivering it,
           we simplify the process <br/> with intuitive tools tailored to real-world needs.</p>
           </div>
        <div className={styles.img_container}>
          <img src={fourimg1} alt="" />
          <img src={fourimg2} alt="" />
          <img src={fourimg3} alt="" />
          <img src={fourimg4} alt="" />
          {/* <img src={threimg5} alt="" />
          <img src={threimg6} alt="" /> */}
        </div>
      </div>
    </section>
  );
};

export default RowThreeSection;
