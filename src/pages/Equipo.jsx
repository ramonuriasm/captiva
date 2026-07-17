import React from 'react';

const Equipo = () => {
  const miembros = [
    { name: 'Ana García', role: 'Directora Creativa', img: 'https://picsum.photos/seed/ana/300/300' },
    { name: 'Carlos López', role: 'Productor Audiovisual', img: 'https://picsum.photos/seed/carlos/300/300' },
    { name: 'Laura Martínez', role: 'Estratega de Contenido', img: 'https://picsum.photos/seed/laura/300/300' },
    { name: 'Miguel Torres', role: 'Diseñador Gráfico', img: 'https://picsum.photos/seed/miguel/300/300' },
    { name: 'Sofía Ramírez', role: 'Community Manager', img: 'https://picsum.photos/seed/sofia/300/300' },
    { name: 'Javier Herrera', role: 'Analista de Marketing', img: 'https://picsum.photos/seed/javier/300/300' },
  ];

  return (
    <div className="page">
      <section style={{ padding: '60px 0' }}>
        <div className="container text-center">
          <h1 className="section-title">Nuestro Equipo</h1>
          <p className="section-subtitle">Profesionales apasionados por lo que hacen.</p>
          <div className="grid-3" style={{ marginTop: '30px' }}>
            {miembros.map((m, idx) => (
              <div key={idx} className="card">
                <img src={m.img} alt={m.name} style={{ width: '100%', borderRadius: '12px', aspectRatio: '1/1', objectFit: 'cover' }} />
                <h3 style={{ marginTop: '15px' }}>{m.name}</h3>
                <p style={{ color: '#7f8c8d' }}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Equipo;