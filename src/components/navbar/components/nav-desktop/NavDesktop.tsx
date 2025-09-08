import styles from "./NavDesktop.module.css";
import { Link } from "react-router-dom"; 
import medbridge from "../../../../assets/images/png/medbridge-img.png";
import PrimaryButton from "../../../buttons/primary-button/PrimaryButton";
import type { INavLink } from "../../../../types";
import NavLinks from "./comps/nav-link-section/NavLink";

// Interfaces
interface IProps {
  allNavLinks: INavLink[] | null;
}

function NavDesktop({ allNavLinks }: IProps) {
  return (
    <section className={styles.navbar__desktop_view_container}>
      {/* Company Logo section / Left Section  */}
      <Link to={"/"} className={styles.company_logo_wrapper}>
        <img src={medbridge} alt="medbridge" />
      </Link>

      {/* Nav Link Section / Middle Section */}
      <NavLinks allNavLinks={allNavLinks} />

      {/* Action Button Section / Right Section */}
      <div className={styles.navbar__action_button_section}>
        {/* Login Link */}
       

        {/* Create an Account Button */}
        <PrimaryButton
          placeholder="Sign up"
          onClick={() => (window.location.href = "/signup")}
          className={styles.create_account_button_wrapper}
        />
      </div>
    </section>
  );
}

export default NavDesktop;