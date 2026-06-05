import React from 'react';
import styles from './PaperContainer.module.css';

interface PaperContainerProps {
  children: React.ReactNode;
  className?: string;
}

const PaperContainer: React.FC<PaperContainerProps> = ({ children, className = '' }) => {
  return (
    <div className={`${styles.paper} ${className}`}>
      {children}
    </div>
  );
};

export default PaperContainer;
