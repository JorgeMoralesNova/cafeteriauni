/**
 * Categorias.jsx - Página de gestión de categorías
 * @author Jorge de Jesus Morales Nova
 */

import { useEffect, useState } from 'react'
import { Plus, Edit, Trash2, Tags } from 'lucide-react'
import { CategoriasAPI } from '../api'
import Modal from '../components/Modal'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

export default function Categorias() {
  const [categorias, setCategorias] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editCategoria, setEditCategoria] = useState(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    loadCategorias()
  }, [])

  async function loadCategorias() {
    try {
      setLoading(true)
      const data = await CategoriasAPI.getAll()
      setCategorias(data)
    } catch (error) {
      toast.error('Error al cargar categorías')
    } finally {
      setLoading(false)
    }
  }

  function openModal(categoria = null) {
    setEditCategoria(categoria)
    if (categoria) {
      reset({
        nombre: categoria.nombre,
        descripcion: categoria.descripcion || ''
      })
    } else {
      reset({
        nombre: '',
        descripcion: ''
      })
    }
    setModalOpen(true)
  }

  async function onSubmit(data) {
    try {
      if (editCategoria) {
        await CategoriasAPI.update(editCategoria.id, data)
        toast.success('Categoría actualizada')
      } else {
        await CategoriasAPI.create(data)
        toast.success('Categoría creada')
      }
      setModalOpen(false)
      loadCategorias()
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar')
    }
  }

  async function deleteCategoria(categoria) {
    if (!confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) return
    
    try {
      await CategoriasAPI.delete(categoria.id)
      toast.success('Categoría eliminada')
      loadCategorias()
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al eliminar')
    }
  }

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-between flex-center mb-20">
        <h3>Listado de Categorías</h3>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} />
          Nueva Categoría
        </button>
      </div>

      {/* Tabla de Categorías */}
      {categorias.length === 0 ? (
        <div className="empty-state">
          <Tags size={48} />
          <p>No hay categorías registradas</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Descripción</th>
                  <th>Productos</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {categorias.map(cat => (
                  <tr key={cat.id}>
                    <td>{cat.id}</td>
                    <td><strong>{cat.nombre}</strong></td>
                    <td>{cat.descripcion || '-'}</td>
                    <td>
                      <span className="badge badge-primary">{cat.total_productos || 0}</span>
                    </td>
                    <td>
                      <div className="flex gap-10">
                        <button className="btn btn-outline btn-sm" onClick={() => openModal(cat)}>
                          <Edit size={14} />
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteCategoria(cat)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={editCategoria ? 'Editar Categoría' : 'Nueva Categoría'}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </button>
            <button className="btn btn-primary" onClick={handleSubmit(onSubmit)}>
              {editCategoria ? 'Actualizar' : 'Crear'}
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
        </form>
      </Modal>
    </div>
  )
}
