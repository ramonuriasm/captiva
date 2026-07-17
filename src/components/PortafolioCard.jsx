import React from 'react';

const PortafolioCard = ({ titulo, descripcion, imagen, videoUrl }) => {
  return (
    <div className="card">
      <img src={imagen} alt={titulo} style={{ width: '100%', borderRadius: '8px', aspectRatio: '16/9', objectFit: 'cover' }} />
      <h3 style={{ marginTop: '12px', color: '#286090' }}>{titulo}</h3>
      <p>{descripcion}</p>
      {videoUrl && (
        <div style={{ marginTop: '12px', borderRadius: '8px', overflow: 'hidden' }}>
          <iframe
            width="100%"
            height="200"
            src={videoUrl}
            title={titulo}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default PortafolioCard;