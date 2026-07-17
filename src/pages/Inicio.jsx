import React from 'react';
import { Link } from 'react-router-dom';

const Inicio = () => {
  return (
    <div className="page">
      {/* Hero */}
      {/* Hero */}
      <section className="hero" style={{ background: 'linear-gradient(135deg, #0B1121, #1E293B)', color: '#fff', padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
            {/* Aquí colocas tu imagen de logotipo */}
            <img 
            src="/logo-captiva.jpg"
            alt="Logo Captiva" 
            style={{ maxWidth: '300px', marginBottom: '20px' }} 
            />
            <p style={{ fontSize: '1.5rem', maxWidth: '700px', margin: '0 auto 30px', color: '#CBD5E1' }}>
            Hacemos contenido que conecta, convence y convierte.
            </p>
            <Link to="/clientes" className="btn-primary">Ver nuestro trabajo</Link>
        </div>
      </section>

      {/* Beneficios */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <h2 className="section-title text-center">¿Por qué elegirnos?</h2>
          <div className="grid-3" style={{ marginTop: '30px' }}>
            <div className="card text-center">
              <h3>🎯 Estrategia</h3>
              <p>Diseñamos contenido basado en datos y objetivos claros.</p>
            </div>
            <div className="card text-center">
              <h3>🎨 Creatividad</h3>
              <p>Historias visuales que destacan y emocionan a tu audiencia.</p>
            </div>
            <div className="card text-center">
              <h3>📈 Resultados</h3>
              <p>Medimos y optimizamos cada pieza para maximizar el impacto.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Presentación */}
      <section style={{ padding: '60px 0', background: '#f1f2f6' }}>
        <div className="container text-center">
          <h2 className="section-title">Video Presentación</h2>
          <p className="section-subtitle">Conoce quiénes somos y cómo trabajamos.</p>
          <div style={{ maxWidth: '800px', margin: '0 auto', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }}>
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Video presentación"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Equipo (resumen) */}
      <section style={{ padding: '60px 0' }}>
        <div className="container text-center">
          <h2 className="section-title">Nuestro Equipo</h2>
          <p className="section-subtitle">Personas apasionadas por contar historias.</p>
          <div className="grid-3" style={{ marginTop: '20px' }}>
            <div className="card">
              <img src="https://picsum.photos/seed/team1/200/200" alt="Miembro" style={{ width: '100%', borderRadius: '50%', maxWidth: '150px', margin: '0 auto 15px', display: 'block' }} />
              <h4>Ana García</h4>
              <p>Directora Creativa</p>
            </div>
            <div className="card">
              <img src="https://picsum.photos/seed/team2/200/200" alt="Miembro" style={{ width: '100%', borderRadius: '50%', maxWidth: '150px', margin: '0 auto 15px', display: 'block' }} />
              <h4>Carlos López</h4>
              <p>Productor Audiovisual</p>
            </div>
            <div className="card">
              <img src="https://picsum.photos/seed/team3/200/200" alt="Miembro" style={{ width: '100%', borderRadius: '50%', maxWidth: '150px', margin: '0 auto 15px', display: 'block' }} />
              <h4>Laura Martínez</h4>
              <p>Estratega de Contenido</p>
            </div>
          </div>
          <Link to="/equipo" style={{ display: 'inline-block', marginTop: '30px', color: '#e74c3c', fontWeight: '600' }}>Conoce a todo el equipo →</Link>
        </div>
      </section>
    </div>
  );
};

export default Inicio;