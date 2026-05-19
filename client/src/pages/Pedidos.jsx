/**
 * Pedidos.jsx - Página de gestión de pedidos
 * @author Jorge de Jesus Morales Nova
 */

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Eye, Trash2, ClipboardList } from 'lucide-react'
import { PedidosAPI } from '../api'
import Modal from '../components/Modal'
import toast from 'react-hot-toast'

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterEstado, setFilterEstado] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPedido, setSelectedPedido] = useState(null)

  useEffect(() => {
    loadPedidos()
  }, [filterEstado])

  async function loadPedidos() {
    try {
      setLoading(true)
      const data = await PedidosAPI.getAll({ estado: filterEstado })
      setPedidos(data)
    } catch (error) {
      toast.error('Error al cargar pedidos')
    } finally {
      setLoading(false)
    }
  }

  async function viewPedido(id) {
    try {
      const data = await PedidosAPI.getById(id)
      setSelectedPedido(data)
      setModalOpen(true)
    } catch (error) {
      toast.error('Error al cargar detalles del pedido')
    }
  }

  async function updateEstado(id, nuevoEstado) {
    try {
      // Actualizar estado del pedido en el backend
      await PedidosAPI.updateEstado(id, nuevoEstado)
      toast.success('Estado actualizado')
      // Refrescar lista para mostrar el cambio
      loadPedidos()
    } catch (error) {
      toast.error('Error al actualizar estado')
    }
  }

  async function cancelPedido(id) {
    if (!confirm('¿Cancelar este pedido?')) return
    
    try {
      await PedidosAPI.delete(id)
      toast.success('Pedido cancelado')
      loadPedidos()
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al cancelar pedido')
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
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Filtro local por nombre de cliente (búsqueda en tiempo real)
  const filteredPedidos = pedidos.filter(p => 
    p.cliente_nombre?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-between flex-center mb-20">
        <div className="flex flex-center gap-10">
          <div className="search-box">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Buscar por cliente..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="form-control" 
            style={{ width: 'auto' }}
            value={filterEstado}
            onChange={e => setFilterEstado(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="1">Pendiente</option>
            <option value="2">En Preparación</option>
            <option value="3">Listo</option>
            <option value="4">Entregado</option>
            <option value="5">Cancelado</option>
          </select>
        </div>
        <Link to="/pedidos/nuevo" className="btn btn-primary">
          <Plus size={18} />
          Nuevo Pedido
        </Link>
      </div>

      {/* Tabla de Pedidos */}
      {filteredPedidos.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={48} />
          <p>No hay pedidos registrados</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Fecha</th>
                  <th>Total</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredPedidos.map(pedido => (
                  <tr key={pedido.id}>
                    <td><strong>#{pedido.id}</strong></td>
                    <td>{pedido.cliente_nombre}</td>
                    <td style={{ fontSize: '0.85rem' }}>{formatDate(pedido.fecha)}</td>
                    <td className="currency">{formatCurrency(pedido.total)}</td>
                    <td>
                      <select
                        className="form-control"
                        style={{ 
                          width: 'auto', 
                          fontSize: '0.8rem',
                          borderLeft: `4px solid ${pedido.estado_color}`
                        }}
                        value={pedido.id_estado}
                        onChange={e => updateEstado(pedido.id, parseInt(e.target.value))}
                      >
                        <option value="1">Pendiente</option>
                        <option value="2">En Preparación</option>
                        <option value="3">Listo</option>
                        <option value="4">Entregado</option>
                        <option value="5">Cancelado</option>
                      </select>
                    </td>
                    <td>
                      <div className="flex gap-10">
                        <button 
                          className="btn btn-outline btn-sm" 
                          onClick={() => viewPedido(pedido.id)}
                        >
                          <Eye size={14} />
                        </button>
                        {pedido.id_estado === 1 && (
                          <button 
                            className="btn btn-danger btn-sm" 
                            onClick={() => cancelPedido(pedido.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Detalles */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={`Pedido #${selectedPedido?.id || ''}`}
      >
        {selectedPedido && (
          <div>
            <div className="mb-20">
              <p><strong>Cliente:</strong> {selectedPedido.cliente_nombre}</p>
              <p><strong>Fecha:</strong> {formatDate(selectedPedido.fecha)}</p>
              <p><strong>Estado:</strong> 
                <span 
                  className="badge ml-10"
                  style={{ backgroundColor: selectedPedido.estado_color + '20', color: selectedPedido.estado_color }}
                >
                  {selectedPedido.estado_nombre}
                </span>
              </p>
              {selectedPedido.notas && (
                <p><strong>Notas:</strong> {selectedPedido.notas}</p>
              )}
            </div>

            <h4 style={{ marginBottom: 10 }}>Productos</h4>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Cant.</th>
                    <th>P. Unit.</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedPedido.detalles?.map((det, i) => (
                    <tr key={i}>
                      <td>{det.producto_nombre}</td>
                      <td>{det.cantidad}</td>
                      <td>{formatCurrency(det.precio_unitario)}</td>
                      <td>{formatCurrency(det.subtotal)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-between mt-20" style={{ padding: '15px', background: '#f8f9fa', borderRadius: '8px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Total:</span>
              <span style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--success)' }}>
                {formatCurrency(selectedPedido.total)}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
