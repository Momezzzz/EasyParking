import React, { useState } from 'react';

const EntryForm = ({ onVehicleAdded, onCancel }) => {
  const [formData, setFormData] = useState({
    plate: '',
    owner: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.plate.trim() || !formData.owner.trim()) {
      setError('Por favor completa todos los campos');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('http://localhost:3000/vehicles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plate: formData.plate.trim().toUpperCase(),
          owner: formData.owner.trim()
        }),
      });

      if (response.ok) {
        const newVehicle = await response.json();
        onVehicleAdded(newVehicle);
        setFormData({ plate: '', owner: '' });
      } else {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || errorData.error || 'Error desconocido';
        setError(errorMessage);
      }
    } catch (error) {
      setError('Error de conexión: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="plate">
          PLACA DEL VEHÍCULO
        </label>
        <input
          type="text"
          id="plate"
          name="plate"
          value={formData.plate}
          onChange={handleChange}
          placeholder="Ej: ABC123"
          required
          disabled={loading}
          maxLength="10"
        />
      </div>

      <div className="form-group">
        <label htmlFor="owner">
          PROPIETARIO
        </label>
        <input
          type="text"
          id="owner"
          name="owner"
          value={formData.owner}
          onChange={handleChange}
          placeholder="Ej: Juan Pérez"
          required
          disabled={loading}
        />
      </div>

      {error && (
        <div className="message error">
          {error}
        </div>
      )}

      <div className="form-actions">
        <button 
          type="submit" 
          className="btn"
          disabled={loading}
        >
          {loading ? 'Guardando...' : 'Guardar Vehículo'}
        </button>
        <button 
          type="button" 
          className="btn outline"
          onClick={onCancel}
          disabled={loading}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default EntryForm;