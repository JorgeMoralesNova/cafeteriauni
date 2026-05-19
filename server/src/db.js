/**
 * db.js - Gestión de conexión a MySQL usando pool de conexiones
 * @author Jorge de Jesus Morales Nova
 * @description Módulo que exporta un pool de conexiones MySQL para
 *              mejorar el rendimiento y manejo de conexiones simultáneas
 */

import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Cargar variables de entorno desde archivo .env
dotenv.config();

/**
 * Pool de conexiones MySQL
 * Permite reutilizar conexiones y manejar múltiples solicitudes concurrentes
 */
// Pool de conexiones MySQL con límite de 10 conexiones concurrentes
export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bd_cafeteria',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

/**
 * Función para probar la conexión a la base de datos
 */
export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conexión a MySQL establecida correctamente');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Error al conectar con MySQL:', error.message);
    return false;
  }
}
