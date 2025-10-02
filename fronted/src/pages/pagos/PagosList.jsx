// src/pages/pagos/PagosList.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api'; // Asumiendo archivo centralizado
import { colors } from '../../utils/colors';
import '../../styles/PagosList.css'; // Archivo CSS para estilos específicos

const PagosList = () => {
  const [pagos, setPagos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    id_departamento: '',
    estado: '',
    fecha_inicio: '',
    fecha_fin: ''
  });

  useEffect(() => {
    fetchPagos();
  }, [filters]);

  const fetchPagos = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams(filters).toString();
      const response = await api.get(`/pagos?${queryParams}`);
      setPagos(response.data);
    } catch (err) {
      console.error('Error fetching pagos:', err);
      setError('Error al cargar los pagos.');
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
    fetchPagos(); // Refetch con nuevos filtros
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este pago?')) {
      try {
        await api.delete(`/pagos/${id}`);
        setPagos(pagos.filter(p => p.id_pago !== id)); // Actualizar estado local
      } catch (err) {
        console.error('Error deleting pago:', err);
        alert('Error al eliminar el pago.');
      }
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (error) return <div style={{ color: colors.danger }}>{error}</div>;

  return (
    <div className="pagos-container">
      <h1>Control de Pagos</h1>
      <Link to="/dashboard/pagos/nuevo" className="btn btn-primary">Nuevo Pago</Link>

      <form onSubmit={handleFilterSubmit} className="filters-form">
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
          <label htmlFor="estado">Estado:</label>
          <select id="estado" name="estado" value={filters.estado} onChange={handleFilterChange}>
            <option value="">Todos</option>
            <option value="Pagado">Pagado</option>
            <option value="Pendiente">Pendiente</option>
          </select>
        </div>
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
        <button type="submit" className="btn btn-secondary">Filtrar</button>
      </form>

      <table className="pagos-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Departamento</th>
            <th>Tipo</th>
            <th>Fecha Pago</th>
            <th>Estado</th>
            <th>Monto</th>
            <th>Residente</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pagos.map((pago) => (
            <tr key={pago.id_pago}>
              <td>{pago.id_pago}</td>
              <td>{pago.id_departamento}</td>
              <td>{pago.tipo}</td>
              <td>{pago.fecha_pago}</td>
              <td>
                <span className={`status-badge ${pago.estado.toLowerCase()}`}>
                  {pago.estado}
                </span>
              </td>
              <td>{pago.monto}</td>
              <td>{pago.CI_residente}</td>
              <td>
                <Link to={`/dashboard/pagos/editar/${pago.id_pago}`} className="btn btn-sm btn-secondary">Editar</Link>
                <button onClick={() => handleDelete(pago.id_pago)} className="btn btn-sm btn-danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PagosList;