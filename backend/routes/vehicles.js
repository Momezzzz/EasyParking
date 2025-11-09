const express = require('express');
const router = express.Router();

// Base de datos temporal en memoria (para desarrollo)
let vehicles = [];
let currentId = 1;

// GET /vehicles - Obtener todos los vehículos
router.get('/', async (req, res) => {
  try {
    console.log('📥 Solicitud GET para obtener vehículos');
    console.log(`📊 Vehículos en memoria: ${vehicles.length}`);
    
    // Ordenar por fecha de creación (más reciente primero)
    const sortedVehicles = [...vehicles].sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
    
    res.json(sortedVehicles);
  } catch (error) {
    console.error('❌ Error en GET /vehicles:', error);
    res.status(500).json({ 
      error: 'Error al obtener vehículos',
      message: error.message 
    });
  }
});

// POST /vehicles - Crear nuevo vehículo
router.post('/', async (req, res) => {
  try {
    console.log('📥 Solicitud POST para crear vehículo:', req.body);
    
    const { plate, owner } = req.body;
    
    // Validaciones
    if (!plate || !owner) {
      return res.status(400).json({ 
        error: 'Datos incompletos',
        message: 'La placa y el propietario son requeridos' 
      });
    }

    const plateClean = plate.toString().trim();
    const ownerClean = owner.toString().trim();

    if (plateClean.length === 0 || ownerClean.length === 0) {
      return res.status(400).json({ 
        error: 'Datos inválidos',
        message: 'La placa y el propietario no pueden estar vacíos' 
      });
    }

    // Verificar si la placa ya existe
    const existingVehicle = vehicles.find(v => 
      v.plate.toUpperCase() === plateClean.toUpperCase()
    );
    
    if (existingVehicle) {
      return res.status(400).json({ 
        error: 'Placa duplicada',
        message: 'Ya existe un vehículo con esta placa: ' + plateClean 
      });
    }

    // Crear nuevo vehículo
    const newVehicle = {
      _id: currentId.toString(),
      plate: plateClean.toUpperCase(),
      owner: ownerClean,
      createdAt: new Date()
    };

    vehicles.push(newVehicle);
    currentId++;
    
    console.log('✅ Vehículo creado:', newVehicle);
    console.log(`📊 Total de vehículos: ${vehicles.length}`);
    
    res.status(201).json(newVehicle);
    
  } catch (error) {
    console.error('❌ Error en POST /vehicles:', error);
    res.status(500).json({ 
      error: 'Error al crear vehículo',
      message: error.message 
    });
  }
});

// DELETE /vehicles/:id - Eliminar vehículo
router.delete('/:id', async (req, res) => {
  try {
    const vehicleId = req.params.id;
    console.log('📥 Solicitud DELETE para vehículo ID:', vehicleId);
    
    const vehicleIndex = vehicles.findIndex(v => v._id === vehicleId);
    
    if (vehicleIndex === -1) {
      return res.status(404).json({ 
        error: 'Vehículo no encontrado',
        message: `No se encontró un vehículo con ID ${vehicleId}` 
      });
    }

    const deletedVehicle = vehicles.splice(vehicleIndex, 1)[0];
    console.log('✅ Vehículo eliminado:', deletedVehicle);
    console.log(`📊 Vehículos restantes: ${vehicles.length}`);
    
    res.json({ 
      message: 'Vehículo eliminado correctamente',
      vehicle: deletedVehicle 
    });
    
  } catch (error) {
    console.error('❌ Error en DELETE /vehicles/:id:', error);
    res.status(500).json({ 
      error: 'Error al eliminar vehículo',
      message: error.message 
    });
  }
});

// GET /vehicles/:id - Obtener un vehículo específico (opcional)
router.get('/:id', async (req, res) => {
  try {
    const vehicleId = req.params.id;
    const vehicle = vehicles.find(v => v._id === vehicleId);
    
    if (!vehicle) {
      return res.status(404).json({ 
        error: 'Vehículo no encontrado',
        message: `No se encontró un vehículo con ID ${vehicleId}` 
      });
    }
    
    res.json(vehicle);
  } catch (error) {
    console.error('❌ Error en GET /vehicles/:id:', error);
    res.status(500).json({ 
      error: 'Error al obtener vehículo',
      message: error.message 
    });
  }
});

module.exports = router;