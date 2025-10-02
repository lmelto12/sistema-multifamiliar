// src/pages/Dashboard.jsx
import React from 'react';
import Navigation from '../components/Navigation';
import '../styles/Dashboard.css'; // Archivo CSS para estilos del dashboard

const Dashboard = ({ children }) => { // El contenido específico de cada módulo se pasa como 'children'
  return (
    <div className="dashboard-container">
      <Navigation />
      <main className="dashboard-main">
        <div className="main-content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;