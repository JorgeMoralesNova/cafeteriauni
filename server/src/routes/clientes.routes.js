/**
 * clientes.routes.js - Rutas para gestión de clientes
 * @author Jorge de Jesus Morales Nova
 */

import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

// GET - Obtener todos los clientes con el historial de pedidos
router.get('/', async (req, res, next) => {
  try {
    // Subconsulta para contar pedidos de cada cliente
    const [rows] = await pool.query(`
      SELECT c.*, 
        (SELECT COUNT(*) FROM pedido p WHERE p.id_cliente = c.id) as total_pedidos
      FROM cliente c
      ORDER BY c.nombre
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// GET - Obtener cliente por ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      'SELECT * FROM cliente WHERE id = ?',
      [id]
    );
    if (!rows.length) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// GET - Obtener pedidos de un cliente
router.get('/:id/pedidos', async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(`
      SELECT p.*, e.nombre as estado_nombre
      FROM pedido p
      JOIN estado_pedido e ON p.id_estado = e.id
      WHERE p.id_cliente = ?
      ORDER BY p.fecha DESC
    `, [id]);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// POST - Crear nuevo cliente
router.post('/', async (req, res, next) => {
  try {
    const { nombre, email, telefono } = req.body;

    if (!nombre) {
      return res.status(400).json({ error: 'El nombre es requerido' });
    }

    const [result] = await pool.query(
      'INSERT INTO cliente (nombre, email, telefono) VALUES (?, ?, ?)',
      [nombre, email || null, telefono || null]
    );

    res.status(201).json({
      id: result.insertId,
      nombre,
      email,
      telefono,
      message: 'Cliente creado exitosamente'
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya existe un cliente con ese email' });
    }
    next(error);
  }
});

// PUT - Actualizar cliente
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, email, telefono } = req.body;

    const [result] = await pool.query(
      'UPDATE cliente SET nombre = ?, email = ?, telefono = ? WHERE id = ?',
      [nombre, email, telefono, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    res.json({ message: 'Cliente actualizado exitosamente' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya existe un cliente con ese email' });
    }
    next(error);
  }
});

// DELETE - Eliminar cliente
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verificar si tiene pedidos
    const [pedidos] = await pool.query(
      'SELECT COUNT(*) as total FROM pedido WHERE id_cliente = ?',
      [id]
    );

    if (pedidos[0].total > 0) {
      return res.status(400).json({ 
        error: 'No se puede eliminar el cliente porque tiene pedidos registrados' 
      });
    }

    const [result] = await pool.query('DELETE FROM cliente WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    res.json({ message: 'Cliente eliminado exitosamente' });
  } catch (error) {
    next(error);
  }
});

export default router;
