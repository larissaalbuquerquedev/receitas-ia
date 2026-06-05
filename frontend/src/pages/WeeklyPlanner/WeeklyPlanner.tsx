import React from 'react';
import WeeklyBoard from '../../components/planner/WeeklyBoard/WeeklyBoard';
import styles from './WeeklyPlanner.module.css';

const WeeklyPlanner: React.FC = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 className={styles.title}>Planejador Semanal</h2>
        <p className={styles.subtitle}>O que vamos comer esta semana?</p>
      </header>
      
      <WeeklyBoard />
    </div>
  );
};

export default WeeklyPlanner;
