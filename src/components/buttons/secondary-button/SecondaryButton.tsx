import React from "react";
import styles from "./SecondaryButton.module.css";

// Interfaces
interface IProps {
  className?: string;
  placeholder: string;
  withArrow?: boolean;
  isActionLoading?: boolean;
  disabled?: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement> | undefined;
}

function SecondaryButton({
  className,
  placeholder,
  disabled = false,
  onClick,
}: IProps) {
  return (
    <div className={`${styles['secondary-button-wrapper']} ${className}`}>
      <button 
        disabled={disabled} 
        onClick={onClick}
        className={styles.button}
      >
        {placeholder}
      </button>
    </div>
  );
}

export default SecondaryButton;