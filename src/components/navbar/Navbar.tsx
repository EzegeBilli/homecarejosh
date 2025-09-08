import styles from "./Navbar.module.css";
import { useState, useEffect } from "react";
import { NavigationLinks } from "../../constants/NavigationLinks";
import type { INavLink } from "../../types";
import NavDesktop from "./components/nav-desktop/NavDesktop";
import NavMobile from "./components/nav-mobile/NavMobile";


function Navbar() {
  // States, Functions and Variables
  const [allNavLinks, setAllNavLinks] = useState<INavLink[] | null>(null);

  // Fetch navigation links on component mount
  useEffect(() => {
    setAllNavLinks(NavigationLinks);
  }, []);

  return (
    <nav className={styles.navbar_container}>
      {/* Desktop view of navbar */}
      <NavDesktop allNavLinks={allNavLinks} />
      {/* Mobile view of navbar */}
      <NavMobile allNavLinks={allNavLinks} />
    </nav>
  );
}

export default Navbar;