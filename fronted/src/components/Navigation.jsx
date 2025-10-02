// src/components/Navigation.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { colors } from '../utils/colors';
import '../styles/Navigation.css'; // Archivo CSS para estilos de navegación

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/dashboard', label: 'Inicio' },
    { path: '/dashboard/pagos', label: 'Pagos' },
    { path: '/dashboard/recibos', label: 'Recibos' },
    { path: '/dashboard/morosidad', label: 'Morosidad' },
    { path: '/dashboard/reportes', label: 'Reportes' },
    { path: '/dashboard/pagos-personal', label: 'Pagos a Personal' },
    { path: '/dashboard/pasarelas', label: 'Pasarelas de Pago' } // Futuro
  ];

  return (
    <nav className="sidebar-nav" style={{ backgroundColor: colors.primary }}>
      <div className="nav-header">
        <h2>Gestión Financiera</h2>
      </div>
      <ul className="nav-menu">
        {navItems.map((item) => (
          <li key={item.path} className={`nav-item ${isActive(item.path) ? 'active' : ''}`}>
            <Link to={item.path} className="nav-link">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;