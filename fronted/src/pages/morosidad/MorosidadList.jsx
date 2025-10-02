// src/pages/morosidad/MorosidadList.jsx
import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { colors } from '../../utils/colors';
import '../../styles/MorosidadList.css'; // Archivo CSS para estilos específicos

const MorosidadList = () => {
  const [morosos, setMorosos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroDias, setFiltroDias] = useState(90); // Filtro por defecto

  useEffect(() => {
    fetchMorosos();
  }, [filtroDias]);

  const fetchMorosos = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/morosidad/reporte?dias_limite=${filtroDias}`);
      setMorosos(response.data);
    } catch (err) {
      console.error('Error fetching morosos:', err);
      setError('Error al cargar la lista de morosos.');
    } finally {
      setLoading(false);
    }
  };

  const handleFiltroDiasChange = (e) => {
    setFiltroDias(parseInt(e.target.value));
  };

  const handleVerificarNotificaciones = async () => {
    try {
      await api.post('/morosidad/verificar-notificaciones');
      alert('Verificación de morosidad completada. Revisa los logs del servidor.');
      // Opcionalmente, refrescar la lista
      fetchMorosos();
    } catch (err) {
      console.error('Error verificando notificaciones:', err);
      alert('Error al iniciar la verificación de notificaciones.');
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (error) return <div style={{ color: colors.danger }}>{error}</div>;

  return (
    <div className="morosidad-container">
      <h1>Control de Morosidad</h1>
      <div className="morosidad-controls">
        <div>
          <label htmlFor="filtroDias">Días Límite:</label>
          <input
            type="number"
            id="filtroDias"
            value={filtroDias}
            onChange={handleFiltroDiasChange}
            min="1"
          />
        </div>
        <button onClick={fetchMorosos} className="btn btn-secondary">Aplicar Filtro</button>
        <button onClick={handleVerificarNotificaciones} className="btn btn-primary">Verificar y Notificar</button>
      </div>

      <table className="morosidad-table">
        <thead>
          <tr>
            <th>ID Pago</th>
            <th>Departamento</th>
            <th>Fecha Vencimiento</th>
            <th>Monto</th>
            <th>Tipo</th>
            <th>Residente</th>
            <th>Días de Retraso</th>
            <th>Correo</th>
          </tr>
        </thead>
        <tbody>
          {morosos.map((pago) => (
            <tr key={pago.id_pago}>
              <td>{pago.id_pago}</td>
              <td>{pago.id_departamento}</td>
              <td>{pago.fecha_vencimiento}</td>
              <td>{pago.monto}</td>
              <td>{pago.tipo}</td>
              <td>{pago.CI_residente}</td>
              <td className="retraso-cell">{pago.dias_retraso}</td>
              <td>{pago.correo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MorosidadList;