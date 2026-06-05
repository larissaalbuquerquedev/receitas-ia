import React from 'react';
import Header from '../Header';
import Sidebar from '../Sidebar';
import styles from './PageContainer.module.css';

interface PageContainerProps {
  children: React.ReactNode;
}

const PageContainer: React.FC<PageContainerProps> = ({ children }) => {
  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.mainContent}>
        <Sidebar />
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default PageContainer;
