import React from 'react';

export default function ImageGallery({ image, name }) {
  return (
    <div className="card" style={{ padding: '2rem', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f9' }}>
      <img 
        src={image} 
        alt={name} 
        style={{ width: '100%', maxHeight: '500px', objectFit: 'contain', borderRadius: 'var(--radius-md)' }} 
      />
    </div>
  );
}