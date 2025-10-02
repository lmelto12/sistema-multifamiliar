// src/pages/reportes/ReporteIngresos.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { colors } from '../../utils/colors';
import '../../styles/ReporteIngresos.css'; // Archivo CSS para estilos específicos

const ReporteIngresos = () => {
  const [ingresos, setIngresos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    fecha_inicio: '',
    fecha_fin: '',
    tipo_servicio: '',
    tipo_mantenimiento: '',
    id_departamento: '',
    tipo_ingreso: '' // Alquiler, Servicio, Mantenimiento
  });

  useEffect(() => {
    if (filters.fecha_inicio || filters.fecha_fin || filters.tipo_servicio || filters.tipo_mantenimiento || filters.id_departamento || filters.tipo_ingreso) {
      fetchIngresos();
    }
  }, []); // Cargar vacío al inicio

  const fetchIngresos = async () => {
    try {
      setLoading(true);
      setError(null);
      const queryParams = new URLSearchParams(filters).toString();
      const response = await api.get(`/reportes/ingresos?${queryParams}`);
      setIngresos(response.data);
    } catch (err) {
      console.error('Error fetching ingresos:', err);
      setError('Error al cargar el reporte de ingresos.');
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
    fetchIngresos(); // Refetch con nuevos filtros
  };

  const totalIngresos = ingresos.reduce((sum, item) => sum + parseFloat(item.monto || 0), 0);

  if (error) return <div style={{ color: colors.danger }}>{error}</div>;

  return (
    <div className="reporte-ingresos">
      <h2>Ingresos</h2>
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
          <label htmlFor="tipo_servicio">Tipo Servicio:</label>
          <select id="tipo_servicio" name="tipo_servicio" value={filters.tipo_servicio} onChange={handleFilterChange}>
            <option value="">Todos</option>
            <option value="Agua">Agua</option>
            <option value="Luz">Luz</option>
            <option value="Gas">Gas</option>
          </select>
        </div>
        <div>
          <label htmlFor="tipo_mantenimiento">Tipo Mantenimiento:</label>
          <select id="tipo_mantenimiento" name="tipo_mantenimiento" value={filters.tipo_mantenimiento} onChange={handleFilterChange}>
            <option value="">Todos</option>
            <option value="Preventivo">Preventivo</option>
            <option value="Correctivo">Correctivo</option>
          </select>
        </div>
        <div>
          <label htmlFor="id_departamento">Departamento:</label>
          <input
            type="number"
            id="id_departamento"
            name="id_departamento"
            value={filters.id_departamento}
            onChange={handleFilterChange}
          />
        </div>
        <div>
          <label htmlFor="tipo_ingreso">Tipo Ingreso:</label>
          <select id="tipo_ingreso" name="tipo_ingreso" value={filters.tipo_ingreso} onChange={handleFilterChange}>
            <option value="">Todos</option>
            <option value="servicio">Servicio</option>
            <option value="mantenimiento">Mantenimiento</option>
            <option value="alquiler_area">Alquiler Área Común</option>
          </select>
        </div>
        <button type="submit" className="btn btn-secondary">Aplicar Filtros</button>
      </form>

      {loading ? <div>Cargando...</div> : (
        <>
          <p className="total-ingresos">Total Ingresos: <strong>{totalIngresos.toFixed(2)}</strong></p>
          <table className="reporte-table">
            <thead>
              <tr>
                <th>ID Pago</th>
                <th>Fecha Pago</th>
                <th>Monto</th>
                <th>Tipo Pago</th>
                <th>Departamento</th>
                <th>Residente</th>
                <th>Tipo Servicio</th>
                <th>Tipo Mantenimiento</th>
                <th>Área Alquilada</th>
              </tr>
            </thead>
            <tbody>
              {ingresos.map((ingreso) => (
                <tr key={ingreso.id_pago}>
                  <td>{ingreso.id_pago}</td>
                  <td>{ingreso.fecha_pago}</td>
                  <td>{ingreso.monto}</td>
                  <td>{ingreso.tipo_pago}</td>
                  <td>{ingreso.id_departamento}</td>
                  <td>{ingreso.CI_residente}</td>
                  <td>{ingreso.tipo_servicio}</td>
                  <td>{ingreso.tipo_mantenimiento}</td>
                  <td>{ingreso.nombre_area_alquilada}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default ReporteIngresos;