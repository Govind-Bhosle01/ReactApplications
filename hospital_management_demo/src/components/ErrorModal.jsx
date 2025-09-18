import React from 'react';
import styles from './ErrorModal.module.css';

const ErrorModal = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3>Error</h3>
        <p>{message}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default ErrorModal;
