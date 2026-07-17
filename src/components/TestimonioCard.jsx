import React from 'react';

const TestimonioCard = ({ nombre, empresa, testimonio, videoUrl }) => {
  return (
    <div className="card" style={{ borderTop: '4px solid #E2A639' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
        <img src={`https://picsum.photos/seed/${nombre}/80/80`} alt={nombre} style={{ borderRadius: '50%', width: '60px', height: '60px', objectFit: 'cover' }} />
        <div>
          <h4>{nombre}</h4>
          <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>{empresa}</p>
        </div>
      </div>
      <p style={{ fontStyle: 'italic', marginBottom: '15px' }}>"{testimonio}"</p>
      <div style={{ borderRadius: '8px', overflow: 'hidden' }}>
        <iframe
          width="100%"
          height="200"
          src={videoUrl}
          title={`Testimonio de ${nombre}`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default TestimonioCard;