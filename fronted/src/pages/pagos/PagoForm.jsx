// src/pages/pagos/PagoForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import { colors } from '../../utils/colors';
import '../../styles/PagoForm.css'; // Archivo CSS para estilos del formulario

const PagoForm = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // ID del pago a editar, si existe

  const [formData, setFormData] = useState({
    id_departamento: '',
    id_mantenimiento: '',
    tipo: '',
    fecha_pago: '',
    estado: 'Pendiente',
    monto: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchPago();
    }
  }, [id]);

  const fetchPago = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/pagos/${id}`);
      setFormData(response.data);
    } catch (err) {
      console.error('Error fetching pago:', err);
      setError('Error al cargar el pago para editar.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (id) {
        // Actualizar
        await api.put(`/pagos/${id}`, formData);
        alert('Pago actualizado exitosamente.');
      } else {
        // Crear
        await api.post('/pagos', formData);
        alert('Pago creado exitosamente.');
      }
      navigate('/dashboard/pagos'); // Volver a la lista
    } catch (err) {
      console.error('Error saving pago:', err);
      setError(err.response?.data?.error || 'Error al guardar el pago.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && id) return <div>Cargando...</div>;
  if (error) return <div style={{ color: colors.danger }}>{error}</div>;

  return (
    <div className="pago-form-container">
      <h2>{id ? 'Editar Pago' : 'Crear Nuevo Pago'}</h2>
      <form onSubmit={handleSubmit} className="pago-form">
        <div>
          <label htmlFor="id_departamento">ID Departamento:</label>
          <input
            type="number"
            id="id_departamento"
            name="id_departamento"
            value={formData.id_departamento}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="id_mantenimiento">ID Mantenimiento (opcional):</label>
          <input
            type="number"
            id="id_mantenimiento"
            name="id_mantenimiento"
            value={formData.id_mantenimiento}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="tipo">Tipo de Pago:</label>
          <select id="tipo" name="tipo" value={formData.tipo} onChange={handleChange} required>
            <option value="">Seleccionar...</option>
            <option value="Transferencia">Transferencia</option>
            <option value="Efectivo">Efectivo</option>
            <option value="Tarjeta">Tarjeta</option>
            <option value="Tigo Money">Tigo Money</option>
            {/* Añadir más tipos según sea necesario */}
          </select>
        </div>
        <div>
          <label htmlFor="fecha_pago">Fecha de Pago:</label>
          <input
            type="date"
            id="fecha_pago"
            name="fecha_pago"
            value={formData.fecha_pago}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="estado">Estado:</label>
          <select id="estado" name="estado" value={formData.estado} onChange={handleChange} required>
            <option value="Pendiente">Pendiente</option>
            <option value="Pagado">Pagado</option>
            <option value="Cancelado">Cancelado</option>
          </select>
        </div>
        <div>
          <label htmlFor="monto">Monto:</label>
          <input
            type="number"
            step="0.01"
            id="monto"
            name="monto"
            value={formData.monto}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Guardando...' : (id ? 'Actualizar' : 'Crear')}
        </button>
        <button type="button" onClick={() => navigate('/dashboard/pagos')} className="btn btn-secondary">
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default PagoForm;