/**
 * pedidos.routes.js - Rutas para gestión de pedidos
 * @author Jorge de Jesus Morales Nova
 */

import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

// GET - Obtener todos los pedidos con detalles
router.get('/', async (req, res, next) => {
  try {
    const { estado, fecha } = req.query;
    
    let query = `
      SELECT p.*, 
        c.nombre as cliente_nombre,
        e.nombre as estado_nombre,
        e.color as estado_color
      FROM pedido p
      JOIN cliente c ON p.id_cliente = c.id
      JOIN estado_pedido e ON p.id_estado = e.id
    `;
    
    const conditions = [];
    const params = [];

    if (estado) {
      conditions.push('p.id_estado = ?');
      params.push(estado);
    }

    if (fecha) {
      conditions.push('DATE(p.fecha) = ?');
      params.push(fecha);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY p.fecha DESC';

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// GET - Obtener pedido por ID con detalles completos
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Obtener pedido
    const [pedidos] = await pool.query(`
      SELECT p.*, 
        c.nombre as cliente_nombre,
        c.email as cliente_email,
        c.telefono as cliente_telefono,
        e.nombre as estado_nombre,
        e.color as estado_color
      FROM pedido p
      JOIN cliente c ON p.id_cliente = c.id
      JOIN estado_pedido e ON p.id_estado = e.id
      WHERE p.id = ?
    `, [id]);

    if (!pedidos.length) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    // Obtener detalles del pedido
    const [detalles] = await pool.query(`
      SELECT dp.*, 
        pr.nombre as producto_nombre,
        pr.precio as precio_unitario
      FROM detalle_pedido dp
      JOIN producto pr ON dp.id_producto = pr.id
      WHERE dp.id_pedido = ?
    `, [id]);

    res.json({
      ...pedidos[0],
      detalles
    });
  } catch (error) {
    next(error);
  }
});

// POST - Crear nuevo pedido (usa transacción para integridad de datos)
router.post('/', async (req, res, next) => {
  // Obtener conexión dedicada del pool para la transacción
  const connection = await pool.getConnection();
  
  try {
    const { id_cliente, productos, notas } = req.body;

    // Validar datos requeridos
    if (!id_cliente || !productos || !productos.length) {
      return res.status(400).json({ 
        error: 'Cliente y productos son requeridos' 
      });
    }

    // Iniciar transacción: todas las operaciones deben ejecutarse o ninguna
    await connection.beginTransaction();

    // Calcular total y verificar disponibilidad de cada producto
    let total = 0;
    for (const item of productos) {
      const [prod] = await connection.query(
        'SELECT precio, disponible FROM producto WHERE id = ?',
        [item.id_producto]
      );
      
      // Si el producto no existe o no está disponible, hacer rollback
      if (!prod.length || !prod[0].disponible) {
        await connection.rollback();
        return res.status(400).json({ 
          error: `Producto ${item.id_producto} no disponible` 
        });
      }
      
      total += prod[0].precio * item.cantidad;
    }

    // Insertar encabezado del pedido (estado inicial = 1 "Pendiente")
    const [result] = await connection.query(
      `INSERT INTO pedido (id_cliente, total, notas, id_estado) 
       VALUES (?, ?, ?, 1)`,
      [id_cliente, total, notas || null]
    );

    const pedidoId = result.insertId;

    // Insertar cada línea de detalle del pedido
    for (const item of productos) {
      const [prod] = await connection.query(
        'SELECT precio FROM producto WHERE id = ?',
        [item.id_producto]
      );
      
      const subtotal = prod[0].precio * item.cantidad;
      
      await connection.query(
        `INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario, subtotal)
         VALUES (?, ?, ?, ?, ?)`,
        [pedidoId, item.id_producto, item.cantidad, prod[0].precio, subtotal]
      );
    }

    // Confirmar transacción: todos los inserts son permanentes
    await connection.commit();

    res.status(201).json({
      id: pedidoId,
      id_cliente,
      total,
      notas,
      message: 'Pedido creado exitosamente'
    });
  } catch (error) {
    // Si hay error, deshacer todos los cambios de la transacción
    await connection.rollback();
    next(error);
  } finally {
    // Siempre liberar la conexión de vuelta al pool
    connection.release();
  }
});

// PATCH - Actualizar estado del pedido
router.patch('/:id/estado', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { id_estado } = req.body;

    const [result] = await pool.query(
      'UPDATE pedido SET id_estado = ? WHERE id = ?',
      [id_estado, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    res.json({ message: 'Estado del pedido actualizado' });
  } catch (error) {
    next(error);
  }
});

// DELETE - Cancelar pedido (solo pedidos en estado "Pendiente")
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verificar que el pedido existe y está en estado 1 (Pendiente)
    const [pedido] = await pool.query(
      'SELECT id_estado FROM pedido WHERE id = ?',
      [id]
    );

    if (!pedido.length) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    // Solo se pueden cancelar pedidos que aún no han sido procesados
    if (pedido[0].id_estado !== 1) {
      return res.status(400).json({ 
        error: 'Solo se pueden cancelar pedidos pendientes' 
      });
    }

    // Eliminar detalles primero (FK a pedido) y luego el encabezado
    await pool.query('DELETE FROM detalle_pedido WHERE id_pedido = ?', [id]);
    
    await pool.query('DELETE FROM pedido WHERE id = ?', [id]);

    res.json({ message: 'Pedido cancelado exitosamente' });
  } catch (error) {
    next(error);
  }
});

export default router;
