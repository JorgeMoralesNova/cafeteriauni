/**
 * dashboard.routes.js - Rutas para estadísticas del dashboard
 * @author Jorge de Jesus Morales Nova
 */

import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

// GET - Estadísticas generales del sistema (múltiples consultas en paralelo)
router.get('/stats', async (req, res, next) => {
  try {
    // Conteos básicos para las tarjetas del dashboard
    const [totalPedidos] = await pool.query(
      'SELECT COUNT(*) as total FROM pedido'
    );

    // Suma total de ventas (incluye pedidos cancelados, COALESCE para null)
    const [totalVentas] = await pool.query(
      'SELECT COALESCE(SUM(total), 0) as total FROM pedido'
    );

    const [totalClientes] = await pool.query(
      'SELECT COUNT(*) as total FROM cliente'
    );

    // Solo productos activos/disponibles
    const [totalProductos] = await pool.query(
      'SELECT COUNT(*) as total FROM producto WHERE disponible = true'
    );

    // Distribución de pedidos por cada estado (LEFT JOIN incluye estados sin pedidos)
    const [pedidosPorEstado] = await pool.query(`
      SELECT e.nombre, e.color, COUNT(p.id) as total
      FROM estado_pedido e
      LEFT JOIN pedido p ON e.id = p.id_estado
      GROUP BY e.id, e.nombre, e.color
      ORDER BY e.id
    `);

    res.json({
      total_pedidos: totalPedidos[0].total,
      total_ventas: totalVentas[0].total,
      total_clientes: totalClientes[0].total,
      total_productos: totalProductos[0].total,
      pedidos_por_estado: pedidosPorEstado
    });
  } catch (error) {
    next(error);
  }
});

// GET - Productos más vendidos
router.get('/productos-populares', async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.nombre, p.precio, 
        SUM(dp.cantidad) as total_vendido,
        SUM(dp.subtotal) as total_ingresos
      FROM detalle_pedido dp
      JOIN producto p ON dp.id_producto = p.id
      GROUP BY p.id, p.nombre, p.precio
      ORDER BY total_vendido DESC
      LIMIT 10
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// GET - Ventas por día (últimos 7 días)
router.get('/ventas-semanales', async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        DATE(fecha) as fecha,
        COUNT(*) as total_pedidos,
        SUM(total) as total_ventas
      FROM pedido
      WHERE fecha >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
      GROUP BY DATE(fecha)
      ORDER BY fecha DESC
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// GET - Ventas por categoría
router.get('/ventas-por-categoria', async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT c.nombre as categoria,
        COUNT(dp.id) as total_productos,
        SUM(dp.cantidad) as cantidad_vendida,
        SUM(dp.subtotal) as total_ventas
      FROM detalle_pedido dp
      JOIN producto p ON dp.id_producto = p.id
      JOIN categoria c ON p.id_categoria = c.id
      GROUP BY c.id, c.nombre
      ORDER BY total_ventas DESC
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// GET - Pedidos recientes
router.get('/pedidos-recientes', async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.id, p.fecha, p.total,
        c.nombre as cliente,
        e.nombre as estado,
        e.color as estado_color
      FROM pedido p
      JOIN cliente c ON p.id_cliente = c.id
      JOIN estado_pedido e ON p.id_estado = e.id
      ORDER BY p.fecha DESC
      LIMIT 10
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

export default router;
