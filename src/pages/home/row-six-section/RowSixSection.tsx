import React from "react";
import styles from "./RowSixSection.module.css";

interface FeatureProps {
  icon: React.ReactNode;
  label: string;
  labelColor: "green" | "blue";
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureProps> = ({ icon, label, labelColor, title, description }) => {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      <span
        className={`${styles.label} ${
          labelColor === "green" ? styles.green : styles.blue
        }`}
      >
        {label}
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
};

const Features: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <FeatureCard
          icon={<span>💖</span>}
          label="For Patients"
          labelColor="green"
          title="Personalized, Ongoing Care"
          description="Get matched with professionals who understand your unique needs—from chronic conditions to daily support."
        />
        <FeatureCard
          icon={<span>💬</span>}
          label="For Patients"
          labelColor="green"
          title="Seamless Communication"
          description="Easily chat with your caregiver or doctor, ask questions, or request changes to your care plan—right from your device."
        />
        <FeatureCard
          icon={<span>📑</span>}
          label="For Patients"
          labelColor="green"
          title="Transparency & Peace of Mind"
          description="Track daily tasks, view progress notes, and know exactly what care is being provided at all times."
        />
        <FeatureCard
          icon={<span>📅</span>}
          label="For Care Professionals"
          labelColor="blue"
          title="Flexible Scheduling"
          description="Set your availability, choose assignments that fit your expertise, and maintain full control of your schedule."
        />
        <FeatureCard
          icon={<span>📝</span>}
          label="For Care Professionals"
          labelColor="blue"
          title="Streamlined Task Logging"
          description="Easily document care activities and notes in real-time—no paperwork, just smooth, efficient workflows."
        />
        <FeatureCard
          icon={<span>💵</span>}
          label="For Care Professionals"
          labelColor="blue"
          title="Clear Earnings, On-Time Payments"
          description="Track your completed shifts, monitor your income, and receive secure, timely payments—without the hassle."
        />
      </div>
    </section>
  );
};

export default Features;
