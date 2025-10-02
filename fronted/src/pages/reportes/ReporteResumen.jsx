// src/pages/reportes/ReporteResumen.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { colors } from '../../utils/colors';
import '../../styles/ReporteResumen.css'; // Archivo CSS para estilos específicos

const ReporteResumen = () => {
  const [resumen, setResumen] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    fecha_inicio: '',
    fecha_fin: ''
  });

  useEffect(() => {
    if (filters.fecha_inicio || filters.fecha_fin) {
      fetchResumen();
    }
  }, []); // Cargar vacío al inicio

  const fetchResumen = async () => {
    try {
      setLoading(true);
      setError(null);
      const queryParams = new URLSearchParams(filters).toString();
      const response = await api.get(`/reportes/resumen?${queryParams}`);
      setResumen(response.data);
    } catch (err) {
      console.error('Error fetching resumen:', err);
      setError('Error al cargar el resumen.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchResumen(); // Refetch con nuevos filtros
  };

  if (error) return <div style={{ color: colors.danger }}>{error}</div>;

  return (
    <div className="reporte-resumen">
      <h2>Resumen Financiero</h2>
      <form onSubmit={handleFilterSubmit} className="filters-form">
        <div>
          <label htmlFor="fecha_inicio">Fecha Inicio:</label>
          <input
            type="date"
            id="fecha_inicio"
            name="fecha_inicio"
            value={filters.fecha_inicio}
            onChange={handleFilterChange}
          />
        </div>
        <div>
          <label htmlFor="fecha_fin">Fecha Fin:</label>
          <input
            type="date"
            id="fecha_fin"
            name="fecha_fin"
            value={filters.fecha_fin}
            onChange={handleFilterChange}
          />
        </div>
        <button type="submit" className="btn btn-secondary">Calcular Resumen</button>
      </form>

      {loading ? <div>Cargando...</div> : (
        resumen ? (
          <div className="resumen-data">
            <p><strong>Periodo:</strong> {resumen.periodo.fecha_inicio} a {resumen.periodo.fecha_fin}</p>
            <p><strong>Total Ingresos:</strong> <span className="ingreso-amount">{resumen.total_ingresos.toFixed(2)}</span></p>
            <p><strong>Total Egresos:</strong> <span className="egreso-amount">{resumen.total_egresos.toFixed(2)}</span></p>
            <p><strong>Balance Neto:</strong> <span className={`balance-amount ${resumen.balance >= 0 ? 'positive' : 'negative'}`}>{resumen.balance.toFixed(2)}</span></p>
          </div>
        ) : <p>Ingrese fechas para calcular el resumen.</p>
      )}
    </div>
  );
};

export default ReporteResumen;