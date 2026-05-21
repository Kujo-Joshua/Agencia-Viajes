import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      {/* Puedes agregar un pequeño icono aquí si quieres */}
      <h2>Agencia de Viajes</h2>
      <div style={{ display: 'flex', gap: '5px' }}>
        <Link to="/">Viajes</Link>
        <Link to="/viajeros">Viajeros</Link>
      </div>
    </nav>
  );
}

export default Navbar;