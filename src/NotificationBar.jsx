import React, { useState } from 'react';

function NotificationBar({ message, onClose }) {
  if (!message) return null;
  return (
    <div style={{
      background: '#ffc107',
      color: '#212529',
      padding: '12px 24px',
      textAlign: 'center',
      fontWeight: 'bold',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12)'
    }}>
      {message}
      <button style={{
        marginLeft: '20px',
        background: '#212529',
        color: '#ffc107',
        border: 'none',
        borderRadius: '4px',
        padding: '4px 10px',
        cursor: 'pointer',
        fontWeight: 'bold'
      }} onClick={onClose}>Fermer</button>
    </div>
  );
}

export default NotificationBar;
