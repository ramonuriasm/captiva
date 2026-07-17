import React from 'react';

const Contacto = () => {
  return (
    <div className="page">
      <section style={{ padding: '60px 0' }}>
        <div className="container text-center">
          <h1 className="section-title">Contáctanos</h1>
          <p className="section-subtitle">Escríbenos y te responderemos a la brevedad.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '30px' }}>
            <div style={{ background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <form>
                <input type="text" placeholder="Nombre completo" style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '8px' }} />
                <input type="email" placeholder="Correo electrónico" style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '8px' }} />
                <input type="text" placeholder="Asunto" style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '8px' }} />
                <textarea placeholder="Mensaje" rows="5" style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '8px' }}></textarea>
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>Enviar mensaje</button>
              </form>
            </div>
            <div>
              <div style={{ background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: '20px' }}>
                <h3>Información de contacto</h3>
                <p>📧 info@captiva.com</p>
                <p>📞 +34 123 456 789</p>
                <p>📍 Calle Creativa 123, Madrid</p>
              </div>
              <div style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.394838028722!2d-3.7037977!3d40.4167754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4229e9d1d4f8f1%3A0x7d1f9d6e5f3b4f2!2sPuerta%20del%20Sol!5e0!3m2!1ses!2ses!4v1700000000000"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Mapa"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacto;