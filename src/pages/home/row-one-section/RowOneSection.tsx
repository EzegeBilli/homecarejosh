//import PrimaryButton from "../../../components/buttons/primary-button/PrimaryButton";
import SecondaryButton from "../../../components/buttons/secondary-button/SecondaryButton";
import styles from "./RowOneSection.module.css";

const RowOneSection = () => {
  return (
    <section id="home"  className={styles.section_container}>
      <p className={styles.sub_section_title}>Your trusted Home Care Platform</p>
      <h1 className={styles.section_title}>
        Professional Care at  <br />
        Home, Without the Hassle
      </h1>
      <p className={styles.sub_title}>
        TGet matched with certified caregivers, nurses, or doctors— <br />
        secure, flexible, and personalized  
      </p>
      <div className={styles.btn_container}>
        {/* <PrimaryButton
          placeholder="Sign up"
          onClick={() => (window.location.href = "/signup")}
          className={styles.get_button_wrapper}
          
        /> */}
        <SecondaryButton
          placeholder="Get Started for Free >"
          onClick={() => (window.location.href = "/signup")}
          className={styles.request_button_wrapper}
        />
      </div>
    </section>
  );
};

export default RowOneSection;
