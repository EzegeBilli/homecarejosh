import React from "react";
import styles from "./Footer.module.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import logoimg from "../../assets/images/svg/logo.svg";

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      {/* Left - Logo + Social */}
      <div className={styles.brandSection}>
        <img
          src={logoimg} // 🔗 replace with real logo
          alt="MedBridge Home Care"
          className={styles.logo}
        />
        <div className={styles.socials}>
          <a href="#" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="#" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="#" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="#" aria-label="Instagram">
            <FaInstagram />
          </a>
        </div>
      </div>

      {/* Middle - Explore */}
      <div className={styles.linkGroup}>
        <h4 className={styles.linkTitle}>Explore</h4>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Features</a></li>
          <li><a href="#">How it works</a></li>
        </ul>
      </div>

      {/* Contact */}
      <div className={styles.linkGroup}>
        <h4 className={styles.linkTitle}>Contact Us</h4>
        <ul>
          <li><a href="mailto:contact@medbridge.com">contact@medbridge.com</a></li>
        </ul>
      </div>

      {/* Legal */}
      <div className={styles.linkGroup}>
        <h4 className={styles.linkTitle}>Legal</h4>
        <ul>
          <li><a href="#">Privacy policy</a></li>
          <li><a href="#">Terms and Condition</a></li>
          <li><a href="#">Cookie policy</a></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
