// src/App.js o src/AppRoutes.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import PagosList from './pages/pagos/PagosList';
import PagoForm from './pages/pagos/PagoForm';
import MorosidadList from './pages/morosidad/MorosidadList';
import ReportesPage from './pages/reportes/ReportesPage';
import PagoPersonalForm from './pages/pagosPersonal/PagoPersonalForm'; // Futuro componente

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<div>Bienvenido al Dashboard</div>} />
          <Route path="pagos" element={<PagosList />} />
          <Route path="pagos/nuevo" element={<PagoForm />} />
          <Route path="pagos/editar/:id" element={<PagoForm />} />
          <Route path="morosidad" element={<MorosidadList />} />
          <Route path="reportes" element={<ReportesPage />} />
          <Route path="pagos-personal" element={<PagoPersonalForm />} /> {/* Futuro */}
          <Route path="pasarelas" element={<div>Integración Pasarelas (Futuro)</div>} />
        </Route>
        {/* Ruta para login, register, etc. fuera del dashboard */}
        {/* <Route path="/login" element={<Login />} /> */}
      </Routes>
    </Router>
  );
}

export default AppRoutes;