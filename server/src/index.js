/**
 * index.js - Punto de entrada del servidor backend
 * @author Jorge de Jesus Morales Nova
 * @description Servidor Express para API REST del sistema de cafetería
 */

import express from 'express';
import cors from 'cors';
import { pool, testConnection } from './db.js';

// Importar rutas
import categoriasRoutes from './routes/categorias.routes.js';
import productosRoutes from './routes/productos.routes.js';
import clientesRoutes from './routes/clientes.routes.js';
import pedidosRoutes from './routes/pedidos.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';

// Crear instancia de Express
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Probar conexión a la base de datos al iniciar
testConnection();

// Rutas de la API
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ 
      ok: true, 
      message: 'Servidor funcionando correctamente',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      ok: false, 
      error: 'Error de conexión a la base de datos' 
    });
  }
});

// Montar rutas
app.use('/api/categorias', categoriasRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/pedidos', pedidosRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Middleware de manejo de errores
// Middleware de manejo de errores (4 parámetros = Express lo detecta como error handler)
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ 
    error: 'Error interno del servidor',
    message: err.message 
  });
});

// Ruta no encontrada
// Ruta de fallback para endpoints no definidos
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📚 API disponible en http://localhost:${PORT}/api`);
});
