import React, { useState } from 'react';
import styles from '../styles/components.module.css';

export default function Dropdown({ options, selected, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.dropdown}>
      <button
        className={styles.dropdownButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {selected || 'Select an option'}
        <span className="material-symbols-outlined">arrow_drop_down</span>
      </button>
      {isOpen && (
        <ul className={styles.dropdownList} role="listbox">
          {options.map((option) => (
            <li
              key={option}
              className={styles.dropdownItem}
              onClick={() => {
                onSelect(option);
                setIsOpen(false);
              }}
              role="option"
              aria-selected={selected === option}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
