/**
 * NuevoPedido.jsx - Página para crear nuevos pedidos
 * @author Jorge de Jesus Morales Nova
 */

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, Minus, ShoppingCart, Trash2 } from 'lucide-react'
import { ProductosAPI, ClientesAPI, PedidosAPI } from '../api'
import toast from 'react-hot-toast'

export default function NuevoPedido() {
  const navigate = useNavigate()
  const [productos, setProductos] = useState([])
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [clienteSeleccionado, setClienteSeleccionado] = useState('')
  const [carrito, setCarrito] = useState([])
  const [notas, setNotas] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setLoading(true)
      const [productosData, clientesData] = await Promise.all([
        ProductosAPI.getDisponibles(),
        ClientesAPI.getAll()
      ])
      setProductos(productosData)
      setClientes(clientesData)
    } catch (error) {
      toast.error('Error al cargar datos')
    } finally {
      setLoading(false)
    }
  }

  function agregarProducto(producto) {
    // Si el producto ya está en el carrito, incrementa la cantidad
    const existente = carrito.find(item => item.id_producto === producto.id)
    if (existente) {
      setCarrito(carrito.map(item => 
        item.id_producto === producto.id 
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      ))
    } else {
      // Si no, lo agrega como nuevo ítem con cantidad 1
      setCarrito([...carrito, {
        id_producto: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: 1
      }])
    }
    toast.success(`${producto.nombre} agregado al pedido`)
  }

  function modificarCantidad(idProducto, delta) {
    const item = carrito.find(i => i.id_producto === idProducto)
    if (!item) return

    const nuevaCantidad = item.cantidad + delta
    // Si la cantidad llega a 0, se elimina del carrito
    if (nuevaCantidad <= 0) {
      setCarrito(carrito.filter(i => i.id_producto !== idProducto))
    } else {
      setCarrito(carrito.map(i => 
        i.id_producto === idProducto ? { ...i, cantidad: nuevaCantidad } : i
      ))
    }
  }

  function quitarProducto(idProducto) {
    setCarrito(carrito.filter(i => i.id_producto !== idProducto))
  }

  function calcularTotal() {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0)
  }

  async function crearPedido() {
    // Validaciones antes de enviar
    if (!clienteSeleccionado) {
      toast.error('Seleccione un cliente')
      return
    }
    if (carrito.length === 0) {
      toast.error('Agregue productos al pedido')
      return
    }

    try {
      setSubmitting(true)
      // Enviar pedido con solo id_producto y cantidad (backend calcula precios)
      await PedidosAPI.create({
        id_cliente: parseInt(clienteSeleccionado),
        productos: carrito.map(item => ({
          id_producto: item.id_producto,
          cantidad: item.cantidad
        })),
        notas: notas || null
      })
      toast.success('Pedido creado exitosamente')
      navigate('/pedidos')
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al crear pedido')
    } finally {
      setSubmitting(false)
    }
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value)
  }

  // Agrupar productos por categoría para mostrarlos organizados en el menú
  const productosPorCategoria = productos.reduce((acc, prod) => {
    const cat = prod.categoria_nombre || 'Sin categoría'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(prod)
    return acc
  }, {})

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-between flex-center mb-20">
        <button className="btn btn-outline" onClick={() => navigate('/pedidos')}>
          <ArrowLeft size={18} />
          Volver
        </button>
        <h2>Nuevo Pedido</h2>
        <div></div>
      </div>

      <div className="grid-2">
        {/* Productos */}
        <div>
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Menú de Productos</h3>
            </div>
            
            {/* Selector de Cliente */}
            <div className="form-group mb-20">
              <label>Cliente *</label>
              <select 
                className="form-control"
                value={clienteSeleccionado}
                onChange={e => setClienteSeleccionado(e.target.value)}
              >
                <option value="">Seleccionar cliente...</option>
                {clientes.map(c => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
            </div>

            {/* Productos por Categoría */}
            {Object.entries(productosPorCategoria).map(([categoria, prods]) => (
              <div key={categoria} style={{ marginBottom: 20 }}>
                <h4 style={{ color: 'var(--primary)', marginBottom: 10, borderBottom: '1px solid #eee', paddingBottom: 5 }}>
                  {categoria}
                </h4>
                <div style={{ display: 'grid', gap: 8 }}>
                  {prods.map(prod => (
                    <div 
                      key={prod.id}
                      className="flex flex-between flex-center"
                      style={{ 
                        padding: '10px 15px', 
                        background: '#f8f9fa', 
                        borderRadius: '8px',
                        cursor: 'pointer'
                      }}
                      onClick={() => agregarProducto(prod)}
                    >
                      <div>
                        <span style={{ fontWeight: 500 }}>{prod.nombre}</span>
                        <span style={{ fontSize: '0.85rem', color: 'var(--gray)', marginLeft: 10 }}>
                          {formatCurrency(prod.precio)}
                        </span>
                      </div>
                      <Plus size={18} style={{ color: 'var(--primary)' }} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carrito */}
        <div>
          <div className="card" style={{ position: 'sticky', top: '80px' }}>
            <div className="card-header">
              <h3 className="card-title flex flex-center gap-10">
                <ShoppingCart size={20} />
                Pedido Actual
              </h3>
            </div>

            {carrito.length === 0 ? (
              <div className="empty-state" style={{ padding: 20 }}>
                <p>No hay productos en el pedido</p>
                <p style={{ fontSize: '0.85rem' }}>Haga clic en los productos para agregarlos</p>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: 15 }}>
                  {carrito.map(item => (
                    <div 
                      key={item.id_producto}
                      className="flex flex-between flex-center"
                      style={{ 
                        padding: '10px 0', 
                        borderBottom: '1px solid #eee' 
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <span style={{ fontWeight: 500 }}>{item.nombre}</span>
                        <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>
                          {formatCurrency(item.precio)} c/u
                        </div>
                      </div>
                      <div className="flex flex-center gap-10">
                        <button 
                          className="btn btn-outline btn-sm"
                          onClick={() => modificarCantidad(item.id_producto, -1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ width: 30, textAlign: 'center', fontWeight: 600 }}>
                          {item.cantidad}
                        </span>
                        <button 
                          className="btn btn-outline btn-sm"
                          onClick={() => modificarCantidad(item.id_producto, 1)}
                        >
                          <Plus size={14} />
                        </button>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => quitarProducto(item.id_producto)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="form-group">
                  <label>Notas</label>
                  <textarea 
                    className="form-control"
                    placeholder="Instrucciones especiales..."
                    value={notas}
                    onChange={e => setNotas(e.target.value)}
                  />
                </div>

                <div 
                  className="flex flex-between flex-center"
                  style={{ 
                    padding: '15px', 
                    background: 'var(--primary)', 
                    color: 'white',
                    borderRadius: '8px',
                    marginBottom: 15
                  }}
                >
                  <span style={{ fontSize: '1.1rem' }}>Total:</span>
                  <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                    {formatCurrency(calcularTotal())}
                  </span>
                </div>

                <button 
                  className="btn btn-success"
                  style={{ width: '100%', padding: '15px' }}
                  onClick={crearPedido}
                  disabled={submitting}
                >
                  {submitting ? 'Procesando...' : 'Crear Pedido'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
