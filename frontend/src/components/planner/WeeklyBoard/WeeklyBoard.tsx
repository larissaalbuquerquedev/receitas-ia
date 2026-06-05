import React from 'react';
import { useMeals } from '../../../contexts/MealContext';
import DayColumn from '../DayColumn/DayColumn';
import styles from './WeeklyBoard.module.css';

const days = [
  { id: 'monday', label: 'Segunda' },
  { id: 'tuesday', label: 'Terça' },
  { id: 'wednesday', label: 'Quarta' },
  { id: 'thursday', label: 'Quinta' },
  { id: 'friday', label: 'Sexta' },
  { id: 'saturday', label: 'Sábado' },
  { id: 'sunday', label: 'Domingo' },
];

const WeeklyBoard: React.FC = () => {
  const { meals } = useMeals();

  return (
    <div className={styles.board}>
      {days.map((day) => (
        <DayColumn 
          key={day.id} 
          day={day.id as any} 
          label={day.label} 
          meals={meals.filter((m) => m.day === day.id)} 
        />
      ))}
    </div>
  );
};

export default WeeklyBoard;
