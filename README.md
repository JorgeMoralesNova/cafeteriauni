# ☕ Sistema de Gestión de Pedidos - Cafetería Universitaria

## 📋 Información del Proyecto

| Campo | Detalle |
|-------|---------|
| **Materia** | Desarrollo Web - Unidad 3 |
| **Tema** | Programación lado servidor |
| **Problema seleccionado** | Aplicación para gestionar pedidos de una cafetería escolar o universitaria |
| **Estudiante** | Jorge de Jesus Morales Nova |
| **Semestre** | 8vo Semestre - Ingeniería de Sistemas |
| **Profesor** | Ing. José Manuel Santos Sánchez |

---

## 🎯 Objetivo de la Solución

Desarrollar una aplicación web completa que permita gestionar el proceso de pedidos en una cafetería universitaria, desde el registro de clientes y productos hasta el seguimiento del estado de los pedidos, aplicando tecnologías modernas de desarrollo web.

---

## ✨ Funcionalidades Implementadas

### Gestión de Productos
- ✅ CRUD completo de productos del menú
- ✅ Organización por categorías
- ✅ Control de disponibilidad
- ✅ Precios y descripciones

### Gestión de Categorías
- ✅ CRUD completo de categorías
- ✅ Conteo de productos por categoría
- ✅ Protección de eliminación (no eliminar si tiene productos)

### Gestión de Clientes
- ✅ CRUD completo de clientes
- ✅ Registro de código de estudiante
- ✅ Historial de pedidos por cliente
- ✅ Validación de email único

### Gestión de Pedidos
- ✅ Creación de pedidos con múltiples productos
- ✅ Cálculo automático de totales
- ✅ Cambio de estado del pedido
- ✅ Cancelación de pedidos pendientes
- ✅ Detalles completos del pedido

### Dashboard y Estadísticas
- ✅ Resumen de ventas totales
- ✅ Conteo de pedidos, clientes y productos
- ✅ Pedidos por estado
- ✅ Productos más vendidos
- ✅ Pedidos recientes

### Funcionalidades Extra (Milla Adicional)
- ✅ Diseño profesional y moderno
- ✅ Interfaz responsive
- ✅ Notificaciones toast
- ✅ Validación de formularios
- ✅ Búsqueda y filtros
- ✅ Modal de detalles
- ✅ Carrito de compras interactivo
- ✅ Vista de productos por categoría
- ✅ Transiciones y animaciones suaves

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                       │
│                    http://localhost:5173                         │
├─────────────────────────────────────────────────────────────────┤
│  Páginas:                                                        │
│    ├── Dashboard.jsx (Estadísticas)                              │
│    ├── Productos.jsx (Gestión de menú)                           │
│    ├── Categorias.jsx (Categorías)                               │
│    ├── Clientes.jsx (Clientes)                                   │
│    ├── Pedidos.jsx (Lista de pedidos)                            │
│    └── NuevoPedido.jsx (Crear pedido)                            │
│                                                                  │
│  Componentes:                                                    │
│    ├── Layout.jsx (Sidebar + Header)                             │
│    └── Modal.jsx (Ventanas modales)                              │
│                                                                  │
│  Servicios:                                                      │
│    └── api.js (Comunicación HTTP con Axios)                      │
└───────────────────────────────┬─────────────────────────────────┘
                                │ HTTP/REST
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Node.js + Express)                   │
│                    http://localhost:4000                         │
├─────────────────────────────────────────────────────────────────┤
│  Rutas API:                                                      │
│    ├── /api/categorias (CRUD categorías)                         │
│    ├── /api/productos (CRUD productos)                           │
│    ├── /api/clientes (CRUD clientes)                             │
│    ├── /api/pedidos (CRUD pedidos + detalles)                    │
│    └── /api/dashboard (Estadísticas)                             │
│                                                                  │
│  Conexión:                                                       │
│    └── db.js (Pool de conexiones MySQL)                          │
└───────────────────────────────┬─────────────────────────────────┘
                                │ mysql2/promise
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BASE DE DATOS (MySQL)                         │
│                    bd_cafeteria                                  │
├─────────────────────────────────────────────────────────────────┤
│  Tablas:                                                         │
│    ├── estado_pedido (5 estados)                                 │
│    ├── categoria (6 categorías)                                  │
│    ├── producto (30 productos)                                   │
│    ├── cliente (7 clientes)                                      │
│    ├── pedido (8 pedidos de ejemplo)                             │
│    └── detalle_pedido (detalles)                                 │
│                                                                  │
│  Relaciones:                                                     │
│    ├── producto → categoria (N:1)                                │
│    ├── pedido → cliente (N:1)                                    │
│    ├── pedido → estado_pedido (N:1)                              │
│    └── detalle_pedido → pedido, producto (N:1)                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 Estructura del Proyecto

```
cafeteria-app/
├── README.md                           # Documentación completa
│
├── server/                             # Backend (Node.js + Express)
│   ├── .env                            # Variables de entorno
│   ├── package.json                    # Dependencias del servidor
│   ├── script.sql                      # Script de BD con datos de ejemplo
│   └── src/
│       ├── db.js                       # Pool de conexiones MySQL
│       ├── index.js                    # Punto de entrada Express
│       └── routes/
│           ├── categorias.routes.js    # API categorías
│           ├── productos.routes.js     # API productos
│           ├── clientes.routes.js      # API clientes
│           ├── pedidos.routes.js       # API pedidos
│           └── dashboard.routes.js     # API estadísticas
│
└── client/                             # Frontend (React + Vite)
    ├── index.html                      # HTML principal
    ├── package.json                    # Dependencias del cliente
    ├── vite.config.js                  # Configuración de Vite
    └── src/
        ├── main.jsx                    # Punto de entrada React
        ├── App.jsx                     # Componente principal
        ├── api.js                      # Servicios HTTP
        ├── index.css                   # Estilos globales
        ├── components/
        │   ├── Layout.jsx              # Layout con sidebar
        │   └── Modal.jsx               # Componente modal
        └── pages/
            ├── Dashboard.jsx           # Dashboard con estadísticas
            ├── Productos.jsx           # Gestión de productos
            ├── Categorias.jsx          # Gestión de categorías
            ├── Clientes.jsx            # Gestión de clientes
            ├── Pedidos.jsx             # Lista de pedidos
            └── NuevoPedido.jsx         # Crear nuevo pedido
```

---

## 🛠️ Tecnologías Utilizadas

### Backend
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Node.js** | >= 18.0.0 | Entorno de ejecución JavaScript |
| **Express** | ^4.19.2 | Framework web para API REST |
| **mysql2** | ^3.11.0 | Cliente MySQL con soporte promesas |
| **cors** | ^2.8.5 | Middleware CORS |
| **dotenv** | ^16.4.5 | Variables de entorno |
| **nodemon** | ^3.1.4 | Reinicio automático en desarrollo |

### Frontend
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React** | ^18.3.1 | Biblioteca de UI |
| **Vite** | ^5.4.1 | Herramienta de build |
| **React Router** | ^6.26.1 | Navegación SPA |
| **Axios** | ^1.7.4 | Cliente HTTP |
| **React Hook Form** | ^7.53.0 | Manejo de formularios |
| **Lucide React** | ^0.436.0 | Iconos SVG |
| **React Hot Toast** | ^2.4.1 | Notificaciones |

### Base de Datos
| Tecnología | Propósito |
|------------|-----------|
| **MySQL 8.x** | Sistema de gestión de base de datos relacional |
| **6 Tablas** | estado_pedido, categoria, producto, cliente, pedido, detalle_pedido |
| **Vistas** | vw_pedidos_completos, vw_productos_menu |
| **Índices** | Optimización de consultas frecuentes |

---

## 📊 Modelo de Base de Datos

### Diagrama Entidad-Relación

```
┌─────────────┐       ┌─────────────┐
│   estado_   │       │   cliente   │
│   pedido    │       │             │
├─────────────┤       ├─────────────┤
│ id (PK)     │       │ id (PK)     │
│ nombre      │       │ nombre      │
│ color       │       │ email       │
│ descripcion │       │ telefono    │
└──────┬──────┘       │ codigo_est. │
       │              └──────┬──────┘
       │                     │
       │              ┌──────┴──────┐
       │              │   pedido    │
       │              ├─────────────┤
       │              │ id (PK)     │
       │              │ id_cliente  │──┐
       │              │ fecha       │  │
       │              │ total       │  │
       │              │ id_estado   │◄─┘
       │              └──────┬──────┘
       │                     │
       │              ┌──────┴──────┐
       │              │  detalle_   │
       │              │   pedido    │
       │              ├─────────────┤
       │              │ id (PK)     │
       │              │ id_pedido   │
       │              │ id_producto │──┐
       │              │ cantidad    │  │
       │              │ subtotal    │  │
       │              └─────────────┘  │
       │                               │
┌──────┴──────┐               ┌───────┴───┐
│  categoria  │               │  producto │
│             │               │           │
├─────────────┤               ├───────────┤
│ id (PK)     │◄──────────────│ id (PK)   │
│ nombre      │               │ nombre    │
│ descripcion │               │ precio    │
│ icono       │               │ id_categoria│
└─────────────┘               └───────────┘
```

---

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js 18 o superior
- MySQL 8.x
- npm o yarn

### Paso 1: Crear la Base de Datos

1. Abre MySQL Workbench o tu cliente MySQL preferido
2. Ejecuta el script ubicado en `server/script.sql`
3. Esto creará:
   - La base de datos `bd_cafeteria`
   - Las 6 tablas con relaciones
   - Datos de ejemplo (productos, categorías, clientes, pedidos)

### Paso 2: Configurar el Backend

```bash
# Navegar a la carpeta del servidor
cd server

# Instalar dependencias
npm install

# Configurar variables de entorno
# Editar archivo .env con tus credenciales de MySQL
```

Archivo `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_mysql
DB_NAME=bd_cafeteria
DB_PORT=3306
PORT=4000
```

```bash
# Iniciar el servidor
npm run dev
```

El servidor estará disponible en `http://localhost:4000`

### Paso 3: Configurar el Frontend

```bash
# Navegar a la carpeta del cliente
cd client

# Instalar dependencias
npm install

# Iniciar la aplicación
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## 📡 API Endpoints

### Categorías
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/categorias` | Listar todas |
| GET | `/api/categorias/:id` | Obtener por ID |
| POST | `/api/categorias` | Crear nueva |
| PUT | `/api/categorias/:id` | Actualizar |
| DELETE | `/api/categorias/:id` | Eliminar |

### Productos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/productos` | Listar todos |
| GET | `/api/productos/disponibles` | Solo disponibles |
| GET | `/api/productos/:id` | Obtener por ID |
| POST | `/api/productos` | Crear nuevo |
| PUT | `/api/productos/:id` | Actualizar |
| PATCH | `/api/productos/:id/disponibilidad` | Cambiar disponibilidad |
| DELETE | `/api/productos/:id` | Eliminar |

### Clientes
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/clientes` | Listar todos |
| GET | `/api/clientes/:id` | Obtener por ID |
| GET | `/api/clientes/:id/pedidos` | Pedidos del cliente |
| POST | `/api/clientes` | Crear nuevo |
| PUT | `/api/clientes/:id` | Actualizar |
| DELETE | `/api/clientes/:id` | Eliminar |

### Pedidos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/pedidos` | Listar todos (filtros: estado, fecha) |
| GET | `/api/pedidos/:id` | Obtener con detalles |
| POST | `/api/pedidos` | Crear nuevo |
| PATCH | `/api/pedidos/:id/estado` | Cambiar estado |
| DELETE | `/api/pedidos/:id` | Cancelar |

### Dashboard
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Estadísticas generales |
| GET | `/api/dashboard/productos-populares` | Top 10 productos |
| GET | `/api/dashboard/ventas-semanales` | Últimos 7 días |
| GET | `/api/dashboard/pedidos-recientes` | Últimos 10 pedidos |

---

## 📝 Validaciones Implementadas

### Backend
- Campos requeridos
- Tipos de datos correctos
- Valores positivos en precios
- Integridad referencial
- Manejo de duplicados (email, nombres únicos)
- Protección de eliminación con dependencias

### Frontend
- Validación con React Hook Form
- Mensajes de error en español
- Confirmaciones para eliminar
- Estados de carga
- Notificaciones de éxito/error

---

## 🎨 Características de Diseño

- **Paleta de colores**: Tonos café y marrones (temática cafetería)
- **Sidebar fijo**: Navegación siempre accesible
- **Tarjetas informativas**: Estadísticas claras
- **Tablas responsivas**: Adaptación a pantallas pequeñas
- **Modales elegantes**: Formularios en ventanas emergentes
- **Notificaciones toast**: Feedback inmediato
- **Iconos SVG**: Interfaz moderna y limpia

---

## 📌 Notas Importantes

1. **Base de datos**: El script incluye datos de ejemplo para pruebas inmediatas
2. **Seguridad**: Las contraseñas de BD se manejan con variables de entorno
3. **Pool de conexiones**: Máximo 10 conexiones simultáneas
4. **Transacciones**: Los pedidos usan transacciones para integridad
5. **CORS**: Habilitado para desarrollo local

---

## 👤 Autor

**Jorge de Jesus Morales Nova**
- 8vo Semestre - Ingeniería de Sistemas
- Desarrollo Web - Unidad 3
- Universidad: [Nombre de la Universidad]

---

## 📄 Licencia

Este proyecto fue desarrollado como trabajo académico para la materia de Desarrollo Web.
