/**
 * categorias.routes.js - Rutas para gestión de categorías de productos
 * @author Jorge de Jesus Morales Nova
 */

import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

// GET - Obtener todas las categorías con el conteo de productos asociados
router.get('/', async (req, res, next) => {
  try {
    // Subconsulta para contar cuántos productos tiene cada categoría
    const [rows] = await pool.query(`
      SELECT c.*, 
        (SELECT COUNT(*) FROM producto p WHERE p.id_categoria = c.id) as total_productos
      FROM categoria c
      ORDER BY c.nombre
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

// GET - Obtener categoría por ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      'SELECT * FROM categoria WHERE id = ?',
      [id]
    );
    if (!rows.length) {
      return res.status(404).json({ error: 'Categoría no encontrada' });
    }
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
});

// POST - Crear nueva categoría (nombre único requerido)
router.post('/', async (req, res, next) => {
  try {
    const { nombre, descripcion } = req.body;
    
    // Validar campo requerido
    if (!nombre) {
      return res.status(400).json({ error: 'El nombre es requerido' });
    }

    const [result] = await pool.query(
      'INSERT INTO categoria (nombre, descripcion) VALUES (?, ?)',
      [nombre, descripcion || null]
    );

    res.status(201).json({
      id: result.insertId,
      nombre,
      descripcion,
      message: 'Categoría creada exitosamente'
    });
  } catch (error) {
    // Capturar error de duplicado (nombre único en BD)
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya existe una categoría con ese nombre' });
    }
    next(error);
  }
});

// PUT - Actualizar categoría
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    const [result] = await pool.query(
      'UPDATE categoria SET nombre = ?, descripcion = ? WHERE id = ?',
      [nombre, descripcion, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Categoría no encontrada' });
    }

    res.json({ message: 'Categoría actualizada exitosamente' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Ya existe una categoría con ese nombre' });
    }
    next(error);
  }
});

// DELETE - Eliminar categoría
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verificar si tiene productos asociados
    const [productos] = await pool.query(
      'SELECT COUNT(*) as total FROM producto WHERE id_categoria = ?',
      [id]
    );

    if (productos[0].total > 0) {
      return res.status(400).json({ 
        error: 'No se puede eliminar la categoría porque tiene productos asociados' 
      });
    }

    const [result] = await pool.query('DELETE FROM categoria WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Categoría no encontrada' });
    }

    res.json({ message: 'Categoría eliminada exitosamente' });
  } catch (error) {
    next(error);
  }
});

export default router;
