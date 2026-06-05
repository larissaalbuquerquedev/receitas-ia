import React from 'react';
import { useShoppingList } from '../../contexts/ShoppingListContext';
import styles from './ShoppingList.module.css';

const ShoppingList: React.FC = () => {
  const { shoppingItems } = useShoppingList();
  const categories = Object.keys(shoppingItems);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 className={styles.title}>Para a despensa</h2>
        <p className={styles.subtitle}>O que precisamos buscar para as refeições da semana.</p>
      </header>

      {categories.length > 0 ? (
        <div className={styles.notepad}>
          <div className={styles.tornEdge}></div>
          <div className={styles.notepadContent}>
            {categories.map((cat) => (
              <section key={cat} className={styles.categorySection}>
                <h3 className={styles.categoryTitle}>{cat}</h3>
                <ul className={styles.list}>
                  {shoppingItems[cat].map((item, idx) => (
                    <li key={`${cat}-${idx}`} className={styles.item}>
                      <input type="checkbox" className={styles.checkbox} id={`item-${cat}-${idx}`} />
                      <label htmlFor={`item-${cat}-${idx}`} className={styles.itemLabel}>
                        <span className={styles.itemName}>{item.name}</span>
                        <span className={styles.itemAmount}>
                          {item.amount} {item.unit}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>Sua lista está vazia por enquanto.</p>
          <p>Planeje algumas refeições e os ingredientes aparecerão aqui magicamente.</p>
        </div>
      )}
    </div>
  );
};

export default ShoppingList;
