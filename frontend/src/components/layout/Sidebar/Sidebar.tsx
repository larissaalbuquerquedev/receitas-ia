import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const Sidebar: React.FC = () => {
  const navItems = [
    { path: '/', label: 'Início' },
    { path: '/planner', label: 'Planejador' },
    { path: '/recipes', label: 'Livro de Receitas' },
    { path: '/shopping-list', label: 'Lista de Compras' },
    { path: '/settings', label: 'Configurações' },
  ];

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.label}>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
