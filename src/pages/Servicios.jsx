import React from 'react';

const Servicios = () => {
  const servicios = [
    { icon: '📹', title: 'Producción de Video', desc: 'Desde spots publicitarios hasta contenido corporativo de alta calidad.' },
    { icon: '✍️', title: 'Copywriting', desc: 'Textos persuasivos que conectan con tu audiencia y generan acción.' },
    { icon: '📸', title: 'Fotografía Profesional', desc: 'Imágenes impactantes para redes sociales, productos y eventos.' },
    { icon: '🎨', title: 'Diseño Gráfico', desc: 'Identidad visual, piezas publicitarias y material digital.' },
    { icon: '📱', title: 'Social Media Management', desc: 'Gestión integral de tus redes sociales con contenido estratégico.' },
    { icon: '🚀', title: 'Marketing Digital', desc: 'Campañas pagadas, SEO y estrategias de crecimiento.' },
  ];

  return (
    <div className="page">
      <section style={{ padding: '60px 0' }}>
        <div className="container text-center">
          <h1 className="section-title">Nuestros Servicios</h1>
          <p className="section-subtitle">Soluciones creativas para hacer crecer tu marca.</p>
          <div className="grid-3" style={{ marginTop: '30px' }}>
            {servicios.map((s, idx) => (
              <div key={idx} className="card text-center">
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Servicios;