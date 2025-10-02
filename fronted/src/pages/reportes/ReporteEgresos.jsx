// src/pages/reportes/ReporteEgresos.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { colors } from '../../utils/colors';
import '../../styles/ReporteEgresos.css'; // Archivo CSS para estilos específicos

const ReporteEgresos = () => {
  const [egresos, setEgresos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    fecha_inicio: '',
    fecha_fin: '',
    cargo: '',
    CI_personal: ''
  });

  useEffect(() => {
    if (filters.fecha_inicio || filters.fecha_fin || filters.cargo || filters.CI_personal) {
      fetchEgresos();
    }
  }, []); // Cargar vacío al inicio

  const fetchEgresos = async () => {
    try {
      setLoading(true);
      setError(null);
      const queryParams = new URLSearchParams(filters).toString();
      const response = await api.get(`/reportes/egresos?${queryParams}`);
      setEgresos(response.data);
    } catch (err) {
      console.error('Error fetching egresos:', err);
      setError('Error al cargar el reporte de egresos.');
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
    fetchEgresos(); // Refetch con nuevos filtros
  };

  // Asumiendo que la estructura de egresos es la de la tabla PERSONAL (con total_pagado)
  const totalEgresos = egresos.reduce((sum, item) => sum + parseFloat(item.total_pagado || item.monto || 0), 0);

  if (error) return <div style={{ color: colors.danger }}>{error}</div>;

  return (
    <div className="reporte-egresos">
      <h2>Egresos</h2>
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
        <div>
          <label htmlFor="cargo">Cargo:</label>
          <select id="cargo" name="cargo" value={filters.cargo} onChange={handleFilterChange}>
            <option value="">Todos</option>
            <option value="Guardia">Guardia</option>
            <option value="Conserje">Conserje</option>
            <option value="Administrador">Administrador</option>
            {/* Añadir más cargos según la base de datos */}
          </select>
        </div>
        <div>
          <label htmlFor="CI_personal">CI Personal:</label>
          <input
            type="text"
            id="CI_personal"
            name="CI_personal"
            value={filters.CI_personal}
            onChange={handleFilterChange}
          />
        </div>
        <button type="submit" className="btn btn-secondary">Aplicar Filtros</button>
      </form>

      {loading ? <div>Cargando...</div> : (
        <>
          <p className="total-egresos">Total Egresos: <strong>{totalEgresos.toFixed(2)}</strong></p>
          <table className="reporte-table">
            <thead>
              <tr>
                <th>CI Personal</th>
                <th>Cargo</th>
                <th>Salario</th>
                <th>Fecha Contratación</th>
                <th>Total Pagado</th> {/* Ajustar si se usa PAGO_PERSONAL */}
              </tr>
            </thead>
            <tbody>
              {egresos.map((egreso) => (
                <tr key={egreso.CI_personal}>
                  <td>{egreso.CI_personal}</td>
                  <td>{egreso.cargo}</td>
                  <td>{egreso.salario}</td>
                  <td>{egreso.fecha_contra}</td>
                  <td>{egreso.total_pagado ? egreso.total_pagado.toFixed(2) : (egreso.monto ? egreso.monto.toFixed(2) : 'N/A')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default ReporteEgresos;