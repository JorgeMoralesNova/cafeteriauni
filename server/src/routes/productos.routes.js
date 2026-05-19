/**
 * productos.routes.js - Rutas para gestión de productos
 * @author Jorge de Jesus Morales Nova
 */

import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

// GET - Obtener todos los productos con información de categoría
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.*, c.nombre as categoria_nombre
      FROM producto p
      LEFT JOIN categoria c ON p.id_categoria = c.id
      ORDER BY c.nombre, p.nombre
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// GET - Obtener productos disponibles
router.get('/disponibles', async (req, res, next) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.*, c.nombre as categoria_nombre
      FROM producto p
      LEFT JOIN categoria c ON p.id_categoria = c.id
      WHERE p.disponible = true
      ORDER BY c.nombre, p.nombre
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// GET - Obtener producto por ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(`
      SELECT p.*, c.nombre as categoria_nombre
      FROM producto p
      LEFT JOIN categoria c ON p.id_categoria = c.id
      WHERE p.id = ?
    `, [id]);

    if (!rows.length) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// POST - Crear nuevo producto
router.post('/', async (req, res, next) => {
  try {
    const { nombre, descripcion, precio, id_categoria, disponible } = req.body;

    if (!nombre || !precio || !id_categoria) {
      return res.status(400).json({ 
        error: 'Nombre, precio y categoría son requeridos' 
      });
    }

    const [result] = await pool.query(
      `INSERT INTO producto (nombre, descripcion, precio, id_categoria, disponible) 
       VALUES (?, ?, ?, ?, ?)`,
      [nombre, descripcion || null, precio, id_categoria, disponible !== undefined ? disponible : true]
    );

    res.status(201).json({
      id: result.insertId,
      nombre,
      descripcion,
      precio,
      id_categoria,
      disponible: disponible !== undefined ? disponible : true,
      message: 'Producto creado exitosamente'
    });
  } catch (error) {
    next(error);
  }
});

// PUT - Actualizar producto
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, id_categoria, disponible } = req.body;

    const [result] = await pool.query(
      `UPDATE producto 
       SET nombre = ?, descripcion = ?, precio = ?, id_categoria = ?, disponible = ?
       WHERE id = ?`,
      [nombre, descripcion, precio, id_categoria, disponible, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json({ message: 'Producto actualizado exitosamente' });
  } catch (error) {
    next(error);
  }
});

// PATCH - Cambiar disponibilidad
router.patch('/:id/disponibilidad', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { disponible } = req.body;

    const [result] = await pool.query(
      'UPDATE producto SET disponible = ? WHERE id = ?',
      [disponible, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json({ message: `Producto ${disponible ? 'disponible' : 'no disponible'}` });
  } catch (error) {
    next(error);
  }
});

// DELETE - Eliminar producto (verifica integridad referencial antes)
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verificar integridad referencial: no eliminar si está en pedidos
    const [pedidos] = await pool.query(
      'SELECT COUNT(*) as total FROM detalle_pedido WHERE id_producto = ?',
      [id]
    );

    if (pedidos[0].total > 0) {
      return res.status(400).json({ 
        error: 'No se puede eliminar el producto porque está en pedidos registrados' 
      });
    }

    const [result] = await pool.query('DELETE FROM producto WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json({ message: 'Producto eliminado exitosamente' });
  } catch (error) {
    next(error);
  }
});

export default router;
