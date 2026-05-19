/**
 * Clientes.jsx - Página de gestión de clientes
 * @author Jorge de Jesus Morales Nova
 */

import { useEffect, useState } from 'react'
import { Plus, Edit, Trash2, Search, Users, Phone, Mail } from 'lucide-react'
import { ClientesAPI } from '../api'
import Modal from '../components/Modal'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

export default function Clientes() {
  const [clientes, setClientes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editCliente, setEditCliente] = useState(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    loadClientes()
  }, [])

  async function loadClientes() {
    try {
      setLoading(true)
      const data = await ClientesAPI.getAll()
      setClientes(data)
    } catch (error) {
      toast.error('Error al cargar clientes')
    } finally {
      setLoading(false)
    }
  }

  function openModal(cliente = null) {
    setEditCliente(cliente)
    if (cliente) {
      reset({
        nombre: cliente.nombre,
        email: cliente.email || '',
        telefono: cliente.telefono || '',
        codigo_estudiante: cliente.codigo_estudiante || ''
      })
    } else {
      reset({
        nombre: '',
        email: '',
        telefono: '',
        codigo_estudiante: ''
      })
    }
    setModalOpen(true)
  }

  async function onSubmit(data) {
    try {
      if (editCliente) {
        await ClientesAPI.update(editCliente.id, data)
        toast.success('Cliente actualizado')
      } else {
        await ClientesAPI.create(data)
        toast.success('Cliente creado')
      }
      setModalOpen(false)
      loadClientes()
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al guardar')
    }
  }

  async function deleteCliente(cliente) {
    if (!confirm(`¿Eliminar al cliente "${cliente.nombre}"?`)) return
    
    try {
      await ClientesAPI.delete(cliente.id)
      toast.success('Cliente eliminado')
      loadClientes()
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al eliminar')
    }
  }

  const filteredClientes = clientes.filter(c => 
    c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.codigo_estudiante?.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
            placeholder="Buscar clientes..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} />
          Nuevo Cliente
        </button>
      </div>

      {/* Tabla de Clientes */}
      {filteredClientes.length === 0 ? (
        <div className="empty-state">
          <Users size={48} />
          <p>No hay clientes registrados</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Contacto</th>
                  <th>Código</th>
                  <th>Pedidos</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredClientes.map(cliente => (
                  <tr key={cliente.id}>
                    <td><strong>{cliente.nombre}</strong></td>
                    <td>
                      <div className="flex flex-center gap-10" style={{ marginBottom: 4 }}>
                        <Mail size={14} style={{ color: 'var(--gray)' }} />
                        <span style={{ fontSize: '0.85rem' }}>{cliente.email || '-'}</span>
                      </div>
                      <div className="flex flex-center gap-10">
                        <Phone size={14} style={{ color: 'var(--gray)' }} />
                        <span style={{ fontSize: '0.85rem' }}>{cliente.telefono || '-'}</span>
                      </div>
                    </td>
                    <td>
                      {cliente.codigo_estudiante ? (
                        <span className="badge badge-info">{cliente.codigo_estudiante}</span>
                      ) : '-'}
                    </td>
                    <td>
                      <span className="badge badge-primary">{cliente.total_pedidos || 0}</span>
                    </td>
                    <td>
                      <div className="flex gap-10">
                        <button className="btn btn-outline btn-sm" onClick={() => openModal(cliente)}>
                          <Edit size={14} />
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteCliente(cliente)}>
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
        title={editCliente ? 'Editar Cliente' : 'Nuevo Cliente'}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </button>
            <button className="btn btn-primary" onClick={handleSubmit(onSubmit)}>
              {editCliente ? 'Actualizar' : 'Crear'}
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

          <div className="form-grid">
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email"
                className="form-control" 
                {...register('email', { 
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Email inválido' }
                })} 
              />
              {errors.email && <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>{errors.email.message}</span>}
            </div>

            <div className="form-group">
              <label>Teléfono</label>
              <input className="form-control" {...register('telefono')} />
            </div>
          </div>

          <div className="form-group">
            <label>Código de Estudiante</label>
            <input className="form-control" {...register('codigo_estudiante')} placeholder="Opcional" />
          </div>
        </form>
      </Modal>
    </div>
  )
}
