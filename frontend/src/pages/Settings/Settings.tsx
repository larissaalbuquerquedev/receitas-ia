import React, { useState } from 'react';
import PaperContainer from '../../components/ui/PaperContainer';
import Button from '../../components/ui/Button';
import styles from './Settings.module.css';

const Settings: React.FC = () => {
  const [familyName, setFamilyName] = useState(() => {
    return localStorage.getItem('familyName') || 'Nossa Família';
  });
  
  const [notes, setNotes] = useState(() => {
    return localStorage.getItem('familyNotes') || '';
  });

  const handleSave = () => {
    localStorage.setItem('familyName', familyName);
    localStorage.setItem('familyNotes', notes);
    alert('Preferências guardadas com sucesso!');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 className={styles.title}>Sobre a Família</h2>
        <p className={styles.subtitle}>Personalize o seu espaço de planejamento.</p>
      </header>

      <PaperContainer className={styles.paper}>
        <div className={styles.field}>
          <label className={styles.label}>Nome da Família</label>
          <input 
            className={styles.input} 
            value={familyName} 
            onChange={(e) => setFamilyName(e.target.value)}
            placeholder="Ex: Família Silva"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Notas e Preferências</label>
          <textarea 
            className={styles.textarea} 
            value={notes} 
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ex: Alergias, pratos favoritos, restrições..."
            rows={6}
          />
        </div>

        <div className={styles.actions}>
          <Button variant="primary" onClick={handleSave}>Guardar Mudanças</Button>
        </div>
      </PaperContainer>
    </div>
  );
};

export default Settings;
