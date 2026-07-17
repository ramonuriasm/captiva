import React from 'react';
import TestimonioCard from '../components/TestimonioCard';
import PortafolioCard from '../components/PortafolioCard';
import VideoCard from '../components/VideoCard';

const Clientes = () => {
  const testimonios = [
    { nombre: 'María Pérez', empresa: 'Tech Solutions', testimonio: 'Increíble trabajo, superaron nuestras expectativas.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { nombre: 'Juan Gómez', empresa: 'Green Future', testimonio: 'Profesionales y muy creativos. Recomendados.', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ];

  const portafolio = [
    { titulo: 'Campaña Digital 2025', descripcion: 'Spot publicitario para lanzamiento de producto.', imagen: 'https://picsum.photos/seed/project1/400/300', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { titulo: 'Branding Corporativo', descripcion: 'Identidad visual completa para empresa de tecnología.', imagen: 'https://picsum.photos/seed/project2/400/300', videoUrl: '' },
    { titulo: 'Documental "Historias que Inspiran"', descripcion: 'Corto documental sobre emprendedores locales.', imagen: 'https://picsum.photos/seed/project3/400/300', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ];

  const videosCortos = [
    { titulo: 'Behind the Scenes - Sesión de fotos', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { titulo: 'Consejos de marketing en 60 segundos', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { titulo: 'Transformación de marca', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ];

  return (
    <div className="page">
      {/* Testimonios */}
      <section style={{ padding: '60px 0' }}>
        <div className="container text-center">
          <h2 className="section-title">Testimonios de Clientes</h2>
          <p className="section-subtitle">Lo que dicen quienes confían en nosotros.</p>
          <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '20px' }}>
            {testimonios.map((t, idx) => (
              <TestimonioCard key={idx} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Resultados / Portafolio */}
      <section style={{ padding: '60px 0', background: '#f1f2f6' }}>
        <div className="container text-center">
          <h2 className="section-title">Resultados / Portafolio</h2>
          <p className="section-subtitle">Algunos de nuestros proyectos más recientes.</p>
          <div className="grid-3" style={{ marginTop: '20px' }}>
            {portafolio.map((p, idx) => (
              <PortafolioCard key={idx} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Videos cortos */}
      <section style={{ padding: '60px 0' }}>
        <div className="container text-center">
          <h2 className="section-title">Videos Cortos</h2>
          <p className="section-subtitle">Contenido dinámico para redes sociales.</p>
          <div className="grid-3" style={{ marginTop: '20px' }}>
            {videosCortos.map((v, idx) => (
              <VideoCard key={idx} {...v} />
            ))}
          </div>
        </div>
      </section>

      {/* Llamada a la acción */}
      <section style={{ padding: '60px 0', background: 'linear-gradient(135deg, #286090, #1B998B)', color: '#fff' }}>
        <div className="container text-center">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>¿Listo para trabajar juntos?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>Contáctanos y empecemos a crear contenido que marque la diferencia.</p>
          <a href="/contacto" className="btn-primary" style={{ background: '#e74c3c', color: '#fff' }}>Hablemos</a>
        </div>
      </section>

      {/* Contacto (dentro de Clientes) */}
      <section style={{ padding: '60px 0' }}>
        <div className="container text-center">
          <h2 className="section-title">Contacto</h2>
          <p className="section-subtitle">Estamos aquí para ayudarte.</p>
          <div style={{ maxWidth: '600px', margin: '0 auto', background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <form>
              <input type="text" placeholder="Nombre" style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '8px' }} />
              <input type="email" placeholder="Email" style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '8px' }} />
              <textarea placeholder="Mensaje" rows="4" style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '8px' }}></textarea>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Enviar</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clientes;