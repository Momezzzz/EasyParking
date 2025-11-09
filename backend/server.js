const express = require('express');
const cors = require('cors');

const app = express();

// Middleware esencial
app.use(cors());
app.use(express.json());

// Logging de todas las peticiones
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Importar rutas
const vehiclesRouter = require('./routes/vehicles');
app.use('/vehicles', vehiclesRouter);

// Ruta de prueba básica
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API de EasyParking funcionando!',
    version: '1.0.0',
    database: 'Memoria (para desarrollo)',
    endpoints: {
      getVehicles: 'GET /vehicles',
      createVehicle: 'POST /vehicles',
      deleteVehicle: 'DELETE /vehicles/:id'
    }
  });
});

// Ruta de salud
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'EasyParking Backend'
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Ruta no encontrada',
    path: req.originalUrl 
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error('❌ Error del servidor:', err);
  res.status(500).json({ 
    error: 'Error interno del servidor',
    message: err.message 
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
  console.log(`📊 Ruta de prueba: http://localhost:${PORT}/`);
  console.log(`❤️  Ruta de salud: http://localhost:${PORT}/health`);
  console.log(`🚗 Ruta de vehículos: http://localhost:${PORT}/vehicles`);
  console.log(`💾 Usando base de datos en memoria`);
});