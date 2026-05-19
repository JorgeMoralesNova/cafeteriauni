/**
 * api.js - Servicio HTTP centralizado para comunicación con el backend
 * @author Jorge de Jesus Morales Nova
 */

import axios from 'axios'

// Crear instancia de Axios con URL configurable por variable de entorno
// En desarrollo: http://localhost:4000/api
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  response => response,
  error => {
    console.error('Error API:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

// ============================================================
// SERVICIOS DE CATEGORÍAS
// ============================================================
export const CategoriasAPI = {
  getAll: () => api.get('/categorias').then(r => r.data),
  getById: (id) => api.get(`/categorias/${id}`).then(r => r.data),
  create: (data) => api.post('/categorias', data).then(r => r.data),
  update: (id, data) => api.put(`/categorias/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/categorias/${id}`).then(r => r.data)
}

// ============================================================
// SERVICIOS DE PRODUCTOS
// ============================================================
export const ProductosAPI = {
  getAll: () => api.get('/productos').then(r => r.data),
  getDisponibles: () => api.get('/productos/disponibles').then(r => r.data),
  getById: (id) => api.get(`/productos/${id}`).then(r => r.data),
  create: (data) => api.post('/productos', data).then(r => r.data),
  update: (id, data) => api.put(`/productos/${id}`, data).then(r => r.data),
  toggleDisponibilidad: (id, disponible) => 
    api.patch(`/productos/${id}/disponibilidad`, { disponible }).then(r => r.data),
  delete: (id) => api.delete(`/productos/${id}`).then(r => r.data)
}

// ============================================================
// SERVICIOS DE CLIENTES
// ============================================================
export const ClientesAPI = {
  getAll: () => api.get('/clientes').then(r => r.data),
  getById: (id) => api.get(`/clientes/${id}`).then(r => r.data),
  getPedidos: (id) => api.get(`/clientes/${id}/pedidos`).then(r => r.data),
  create: (data) => api.post('/clientes', data).then(r => r.data),
  update: (id, data) => api.put(`/clientes/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/clientes/${id}`).then(r => r.data)
}

// ============================================================
// SERVICIOS DE PEDIDOS
// ============================================================
export const PedidosAPI = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.estado) params.append('estado', filters.estado)
    if (filters.fecha) params.append('fecha', filters.fecha)
    const query = params.toString()
    return api.get(`/pedidos${query ? '?' + query : ''}`).then(r => r.data)
  },
  getById: (id) => api.get(`/pedidos/${id}`).then(r => r.data),
  create: (data) => api.post('/pedidos', data).then(r => r.data),
  updateEstado: (id, id_estado) => 
    api.patch(`/pedidos/${id}/estado`, { id_estado }).then(r => r.data),
  delete: (id) => api.delete(`/pedidos/${id}`).then(r => r.data)
}

// ============================================================
// SERVICIOS DE DASHBOARD
// ============================================================
export const DashboardAPI = {
  getStats: () => api.get('/dashboard/stats').then(r => r.data),
  getProductosPopulares: () => api.get('/dashboard/productos-populares').then(r => r.data),
  getVentasSemanales: () => api.get('/dashboard/ventas-semanales').then(r => r.data),
  getVentasPorCategoria: () => api.get('/dashboard/ventas-por-categoria').then(r => r.data),
  getPedidosRecientes: () => api.get('/dashboard/pedidos-recientes').then(r => r.data)
}

export default api
