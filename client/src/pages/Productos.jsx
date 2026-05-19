/**
 * Productos.jsx - Página de gestión de productos
 * @author Jorge de Jesus Morales Nova
 */

import { useEffect, useState } from 'react'
import { Plus, Edit, Trash2, Search, Package } from 'lucide-react'
import { ProductosAPI, CategoriasAPI } from '../api'
import Modal from '../components/Modal'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

export default function Productos() {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editProducto, setEditProducto] = useState(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setLoading(true)
      const [productosData, categoriasData] = await Promise.all([
        ProductosAPI.getAll(),
        CategoriasAPI.getAll()
      ])
      setProductos(productosData)
      setCategorias(categoriasData)
    } catch (error) {
      toast.error('Error al cargar productos')
    } finally {
      setLoading(false)
    }
  }

  function openModal(producto = null) {
    setEditProducto(producto)
    if (producto) {
      reset({
        nombre: producto.nombre,
        descripcion: producto.descripcion || '',
        precio: producto.precio,
        id_categoria: producto.id_categoria,
        disponible: producto.disponible
      })
    } else {
      reset({
        nombre: '',
        descripcion: '',
        precio: '',
        id_categoria: '',
        disponible: true
      })
    }
    setModalOpen(true)
  }

  async function onSubmit(data) {
    try {
      if (editProducto) {
        await ProductosAPI.update(editProducto.id, {
          ...data,
          precio: parseFloat(data.precio)
        })
        toast.success('Producto actualizado')
      } else {
        await ProductosAPI.create({
          ...data,
          precio: parseFloat(data.precio)
        })
        toast.success('Producto creado')
      }
      setModalOpen(false)
      loadData()
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar')
    }
  }

  async function deleteProducto(producto) {
    if (!confirm(`¿Eliminar el producto "${producto.nombre}"?`)) return
    
    try {
      await ProductosAPI.delete(producto.id)
      toast.success('Producto eliminado')
      loadData()
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al eliminar')
    }
  }

  async function toggleDisponibilidad(producto) {
    try {
      await ProductosAPI.toggleDisponibilidad(producto.id, !producto.disponible)
      toast.success(producto.disponible ? 'Producto desactivado' : 'Producto activado')
      loadData()
    } catch (error) {
      toast.error('Error al cambiar disponibilidad')
    }
  }

  const filteredProductos = productos.filter(p => 
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.categoria_nombre?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function formatCurrency(value) {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value)
  }

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-between flex-center mb-20">
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Buscar productos..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} />
          Nuevo Producto
        </button>
      </div>

      {/* Productos Grid */}
      {filteredProductos.length === 0 ? (
        <div className="empty-state">
          <Package size={48} />
          <p>No hay productos registrados</p>
        </div>
      ) : (
        <div className="productos-grid">
          {filteredProductos.map(producto => (
            <div key={producto.id} className="producto-card">
              <div className="producto-header">
                <h4>{producto.nombre}</h4>
                <span className="badge badge-primary">{producto.categoria_nombre}</span>
              </div>
              <div className="producto-body">
                <p style={{ fontSize: '0.85rem', color: 'var(--gray)', marginBottom: 8 }}>
                  {producto.descripcion || 'Sin descripción'}
                </p>
                <div className="flex flex-between flex-center">
                  <span className="producto-precio">{formatCurrency(producto.precio)}</span>
                  <span 
                    className={`badge ${producto.disponible ? 'badge-success' : 'badge-danger'}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => toggleDisponibilidad(producto)}
                  >
                    {producto.disponible ? 'Disponible' : 'No disponible'}
                  </span>
                </div>
                <div className="producto-acciones">
                  <button 
                    className="btn btn-outline btn-sm"
                    onClick={() => openModal(producto)}
                  >
                    <Edit size={14} />
                    Editar
                  </button>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteProducto(producto)}
                  >
                    <Trash2 size={14} />
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={editProducto ? 'Editar Producto' : 'Nuevo Producto'}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </button>
            <button className="btn btn-primary" onClick={handleSubmit(onSubmit)}>
              {editProducto ? 'Actualizar' : 'Crear'}
            </button>
          </>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Nombre *</label>
            <input 
              className="form-control" 
              {...register('nombre', { required: 'El nombre es requerido' })} 
            />
            {errors.nombre && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.nombre.message}</span>}
          </div>

          <div className="form-group">
            <label>Descripción</label>
            <textarea className="form-control" {...register('descripcion')} />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Precio *</label>
              <input 
                type="number" 
                step="0.01"
                className="form-control" 
                {...register('precio', { required: 'El precio es requerido', min: { value: 1, message: 'Debe ser mayor a 0' } })} 
              />
              {errors.precio && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.precio.message}</span>}
            </div>

            <div className="form-group">
              <label>Categoría *</label>
              <select 
                className="form-control" 
                {...register('id_categoria', { required: 'Seleccione una categoría' })}
              >
                <option value="">Seleccionar...</option>
                {categorias.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="flex flex-center gap-10">
              <input type="checkbox" {...register('disponible')} />
              Disponible para venta
            </label>
          </div>
        </form>
      </Modal>
    </div>
  )
}
