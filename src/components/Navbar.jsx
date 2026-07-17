import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="logo">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            <span>CAPTIVA</span>
          </NavLink>
        </div>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <ul>
            <li><NavLink to="/" className={({ isActive }) => isActive ? 'active-link' : ''} onClick={() => setMenuOpen(false)}>Inicio</NavLink></li>
            <li><NavLink to="/servicios" className={({ isActive }) => isActive ? 'active-link' : ''} onClick={() => setMenuOpen(false)}>Servicios</NavLink></li>
            <li><NavLink to="/equipo" className={({ isActive }) => isActive ? 'active-link' : ''} onClick={() => setMenuOpen(false)}>Equipo</NavLink></li>
            <li><NavLink to="/clientes" className={({ isActive }) => isActive ? 'active-link' : ''} onClick={() => setMenuOpen(false)}>Clientes</NavLink></li>
            <li><NavLink to="/contacto" className={({ isActive }) => isActive ? 'active-link' : ''} onClick={() => setMenuOpen(false)}>Contacto</NavLink></li>
          </ul>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;