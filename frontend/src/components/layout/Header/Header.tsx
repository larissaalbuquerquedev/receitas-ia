import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const [familyName, setFamilyName] = useState('Nossa Cozinha');

  useEffect(() => {
    const name = localStorage.getItem('familyName');
    if (name) setFamilyName(name);
    
    // Listen for storage changes
    const handleStorage = () => {
      const updatedName = localStorage.getItem('familyName');
      if (updatedName) setFamilyName(updatedName);
    };
    
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <h1>{familyName}</h1>
      </div>
      <div className={styles.context}>
        <span>O que temos para hoje?</span>
      </div>
    </header>
  );
};

export default Header;
