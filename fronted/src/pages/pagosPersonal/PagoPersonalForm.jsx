// src/pages/pagosPersonal/PagoPersonalForm.jsx
// Este es un ejemplo para un formulario de pago directo a personal (si se implementa PAGO_PERSONAL)
// Si los pagos a personal se calculan y se registran de otra manera (por ejemplo, nómina automática),
// este componente podría ser diferente o no existir como un CRUD simple.
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "../../styles/PagoPersonalForm.css"; // Archivo CSS para estilos del formulario

const PagoPersonalForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    CI_personal: "", // O seleccionar de una lista
    monto: "",
    fecha_pago: "",
    descripcion: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Asumiendo que el backend tiene un endpoint para este tipo de pago
      // Si no, la lógica podría ser parte de un cálculo de nómina
      await api.post("/pagos-personal", formData); // Endpoint hipotético
      alert("Pago a personal registrado exitosamente.");
      navigate("/dashboard/pagos-personal"); // Volver a la lista o dashboard
    } catch (err) {
      console.error("Error saving pago personal:", err);
      setError(
        err.response?.data?.error || "Error al registrar el pago al personal."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pago-personal-form-container">
      <h2>Registrar Pago a Personal</h2>
      <form onSubmit={handleSubmit} className="pago-personal-form">
        <div>
          <label htmlFor="CI_personal">CI Personal:</label>
          <input
            type="text"
            id="CI_personal"
            name="CI_personal"
            value={formData.CI_personal}
            onChange={handleChange}
            required
          />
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
          <label htmlFor="descripcion">Descripción:</label>
          <input
            type="text"
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Guardando..." : "Registrar Pago"}
        </button>
        <button
          type="button"
          onClick={() => navigate("/dashboard/pagos-personal")}
          className="btn btn-secondary"
        >
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default PagoPersonalForm;
