import React from 'react';

const VideoCard = ({ titulo, videoUrl }) => {
  return (
    <div className="card">
      <h3 style={{ marginBottom: '10px' }}>{titulo}</h3>
      <div style={{ borderRadius: '8px', overflow: 'hidden' }}>
        <iframe
          width="100%"
          height="250"
          src={videoUrl}
          title={titulo}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default VideoCard;