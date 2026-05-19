/**
 * Dashboard.jsx - Página principal con estadísticas
 * @author Jorge de Jesus Morales Nova
 */

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ShoppingCart, 
  DollarSign, 
  Users, 
  Package,
  TrendingUp,
  Clock,
  ArrowRight
} from 'lucide-react'
import { DashboardAPI } from '../api'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [pedidosRecientes, setPedidosRecientes] = useState([])
  const [productosPopulares, setProductosPopulares] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  async function loadDashboardData() {
    try {
      setLoading(true)
      const [statsData, pedidosData, productosData] = await Promise.all([
        DashboardAPI.getStats(),
        DashboardAPI.getPedidosRecientes(),
        DashboardAPI.getProductosPopulares()
      ])
      setStats(statsData)
      setPedidosRecientes(pedidosData)
      setProductosPopulares(productosData)
    } catch (error) {
      toast.error('Error al cargar datos del dashboard')
    } finally {
      setLoading(false)
    }
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value)
  }

  function formatDate(dateString) {
    return new Date(dateString).toLocaleString('es-CO', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div>
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon pedidos">
            <ShoppingCart size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats?.total_pedidos || 0}</h3>
            <p>Total Pedidos</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon ventas">
            <DollarSign size={24} />
          </div>
          <div className="stat-info">
            <h3>{formatCurrency(stats?.total_ventas || 0)}</h3>
            <p>Total Ventas</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon clientes">
            <Users size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats?.total_clientes || 0}</h3>
            <p>Clientes</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon productos">
            <Package size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats?.total_productos || 0}</h3>
            <p>Productos</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid-2">
        {/* Pedidos por Estado */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Pedidos por Estado</h3>
          </div>
          <div>
            {stats?.pedidos_por_estado?.map(estado => (
              <div key={estado.nombre} className="flex flex-between flex-center mb-10">
                <span>{estado.nombre}</span>
                <span 
                  className="badge" 
                  style={{ backgroundColor: estado.color + '20', color: estado.color }}
                >
                  {estado.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Productos Populares */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <TrendingUp size={20} style={{ marginRight: 8 }} />
              Productos más Vendidos
            </h3>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cant.</th>
                  <th>Ingresos</th>
                </tr>
              </thead>
              <tbody>
                {productosPopulares.slice(0, 5).map((prod, i) => (
                  <tr key={i}>
                    <td>{prod.nombre}</td>
                    <td>{prod.total_vendido}</td>
                    <td>{formatCurrency(prod.total_ingresos)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pedidos Recientes */}
      <div className="card mt-20">
        <div className="card-header">
          <h3 className="card-title">
            <Clock size={20} style={{ marginRight: 8 }} />
            Pedidos Recientes
          </h3>
          <Link to="/pedidos" className="btn btn-outline btn-sm">
            Ver todos
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {pedidosRecientes.map(pedido => (
                <tr key={pedido.id}>
                  <td><strong>#{pedido.id}</strong></td>
                  <td>{pedido.cliente}</td>
                  <td>{formatDate(pedido.fecha)}</td>
                  <td className="currency">{pedido.total?.toLocaleString()}</td>
                  <td>
                    <span 
                      className="badge" 
                      style={{ backgroundColor: pedido.estado_color + '20', color: pedido.estado_color }}
                    >
                      {pedido.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mt-20">
        <div className="card-header">
          <h3 className="card-title">Acciones Rápidas</h3>
        </div>
        <div className="flex gap-10">
          <Link to="/pedidos/nuevo" className="btn btn-primary">
            <ShoppingCart size={18} />
            Nuevo Pedido
          </Link>
          <Link to="/productos" className="btn btn-outline">
            <Package size={18} />
            Gestionar Productos
          </Link>
          <Link to="/clientes" className="btn btn-outline">
            <Users size={18} />
            Ver Clientes
          </Link>
        </div>
      </div>
    </div>
  )
}
