import React, { useState, useEffect } from 'react';
import VehicleList from './VehicleList';
import EntryForm from './EntryForm';

const App = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3000/vehicles');
      
      if (response.ok) {
        const data = await response.json();
        setVehicles(data);
      } else {
        showMessage('Error al cargar los vehículos', 'error');
      }
    } catch (error) {
      showMessage('Error de conexión: ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const handleVehicleAdded = (newVehicle) => {
    setVehicles(prev => [newVehicle, ...prev]);
    setShowForm(false);
    showMessage('✅ Vehículo registrado correctamente', 'success');
  };

  const handleDeleteVehicle = async (vehicleId) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este vehículo?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/vehicles/${vehicleId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setVehicles(prev => prev.filter(v => v._id !== vehicleId));
        showMessage('✅ Vehículo eliminado correctamente', 'success');
      } else {
        showMessage('Error al eliminar el vehículo', 'error');
      }
    } catch (error) {
      showMessage('Error de conexión: ' + error.message, 'error');
    }
  };

  return (
    <div>
      <header className="topbar">
        <div className="brand">
          <div className="logo">EP</div>
          <h1>EasyParking</h1>
        </div>
      </header>

      <main className="container">
        <section className="left">
          <h2>Vehículos registrados</h2>
          
          {/* Estadísticas */}
          <div className="stats-container">
            <div className="stat-card">
              <span className="stat-number">{vehicles.length}</span>
              <div className="stat-label">Total Registrados</div>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {vehicles.filter(v => v.plate.startsWith('A') || v.plate.startsWith('B')).length}
              </span>
              <div className="stat-label">Vehículos Tipo A/B</div>
            </div>
          </div>

          <VehicleList 
            vehicles={vehicles} 
            onDeleteVehicle={handleDeleteVehicle}
            loading={loading}
          />
          
          <div className="actions">
            <button 
              className="btn" 
              onClick={loadVehicles}
              disabled={loading}
            >
              🔄 {loading ? 'Cargando...' : 'Actualizar lista'}
            </button>
            <button 
              className="btn outline"
              onClick={() => setShowForm(true)}
            >
              🚗 Registrar vehículo
            </button>
          </div>
        </section>

        <section className="right">
          <h2>Registrar vehículo</h2>
          
          {showForm ? (
            <EntryForm 
              onVehicleAdded={handleVehicleAdded}
              onCancel={() => setShowForm(false)}
            />
          ) : (
            <div className="empty-state">
              <p>🎯 Haz clic en "Registrar vehículo" para comenzar</p>
            </div>
          )}

          {message.text && (
            <div className={`message ${message.type}`}>
              {message.type === 'success' ? '✅' : '❌'} {message.text}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default App;