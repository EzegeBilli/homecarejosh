import React from "react";
import styles from "./RowNineSection.module.css";

const RowNineSection: React.FC = () => {
  return (
    <section className={styles.section}>
      {/* FAQ header */}
      <div className={styles.header}>
        <h2 className={styles.title}>Got Questions? We’ve Got Answers</h2>
        <p className={styles.subtitle}>
          Whether you're looking for care or providing it, here are the most
          common questions to help you get started confidently.
        </p>
      </div>

      {/* FAQ list */}
      <div className={styles.faqList}>
        <div className={styles.faqItem}>
          <span>How do I request a caregiver or doctor?</span>
          <span className={styles.icon}>+</span>
        </div>
        <div className={styles.faqItem}>
          <span>How are caregivers and doctors vetted?</span>
          <span className={styles.icon}>+</span>
        </div>
        <div className={styles.faqItem}>
          <span>How do I sign up as a caregiver, nurse, or doctor?</span>
          <span className={styles.icon}>+</span>
        </div>
        <div className={styles.faqItem}>
          <span>Can I choose which patients or shifts to accept?</span>
          <span className={styles.icon}>+</span>
        </div>
      </div>

      {/* Contact form */}
      <div className={styles.formCard}>
        <h3 className={styles.formTitle}>Got more questions?</h3>
        <p className={styles.formSubtitle}>
          Send us a message and we'll get back to you shortly.
        </p>
        <form className={styles.form}>
          <label className={styles.label}>
            Name
            <input
              type="text"
              placeholder="Enter your name"
              className={styles.input}
            />
          </label>

          <label className={styles.label}>
            Email address
            <input
              type="email"
              placeholder="Enter your email address"
              className={styles.input}
            />
          </label>

          <label className={styles.label}>
            Your message
            <textarea
              placeholder="Ask your question..."
              className={styles.textarea}
            />
          </label>

          <button type="submit" className={styles.button}>
            Send message →
          </button>
        </form>
      </div>
    </section>
  );
};

export default RowNineSection;
