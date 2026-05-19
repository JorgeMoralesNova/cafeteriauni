/**
 * Layout.jsx - Componente de layout principal con sidebar
 * @author Jorge de Jesus Morales Nova
 */

import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Package, 
  Tags, 
  Users, 
  ClipboardList,
  Coffee,
  Menu
} from 'lucide-react'
import { useState } from 'react'

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/pedidos', icon: ClipboardList, label: 'Pedidos' },
    { to: '/productos', icon: Package, label: 'Productos' },
    { to: '/categorias', icon: Tags, label: 'Categorías' },
    { to: '/clientes', icon: Users, label: 'Clientes' },
  ]

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Coffee size={32} />
          <h1>Cafetería UNI</h1>
          <p>Sistema de Pedidos</p>
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="content-header">
          <div className="flex flex-center gap-10">
            <button 
              className="btn btn-outline"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ display: 'none' }}
            >
              <Menu size={20} />
            </button>
            <h2>Sistema de Gestión de Cafetería</h2>
          </div>
          <div className="flex flex-center gap-10">
            <span style={{ fontSize: '0.9rem', color: 'var(--gray)' }}>
              Jorge de Jesus Morales Nova
            </span>
          </div>
        </header>
        
        <div className="content-body">
          {children}
        </div>
      </main>
    </div>
  )
}
