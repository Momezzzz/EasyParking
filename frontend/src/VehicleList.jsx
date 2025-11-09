import React from 'react';

const VehicleList = ({ vehicles, onDeleteVehicle, loading }) => {
  if (loading) {
    return (
      <div className="loading">
        Cargando vehículos...
      </div>
    );
  }

  if (!vehicles || vehicles.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay vehículos registrados</p>
        <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.7 }}>
          Comienza registrando tu primer vehículo
        </p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="vehicle-list">
      {vehicles.map((vehicle) => (
        <div key={vehicle._id} className="vehicle-card">
          <div style={{ flex: 1 }}>
            <div className="vehicle-info">
              <strong>Placa:</strong> {vehicle.plate} | <strong>Propietario:</strong> {vehicle.owner}
            </div>
            <div className="vehicle-details">
              <span>Registrado: {formatDate(vehicle.createdAt)}</span>
              <span>ID: {vehicle._id}</span>
            </div>
          </div>
          <div className="vehicle-actions">
            <button
              className="btn small-btn delete-btn"
              onClick={() => onDeleteVehicle(vehicle._id)}
              title="Eliminar vehículo"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VehicleList;