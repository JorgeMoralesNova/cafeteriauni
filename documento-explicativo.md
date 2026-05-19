================================================================================
           UNIVERSIDAD DE LA COSTA (CUC) - DEPARTAMENTO DE CUC
================================================================================
Asignatura: Desarrollo Web
Profesor: Ing. José Manuel Santos Sánchez
Fecha: 05/05/2026
Unidad temática: Unidad 3 - Programación lado servidor

================================================================================
           DOCUMENTO EXPLICATIVO — SISTEMA DE GESTIÓN DE PEDIDOS
                      DE CAFETERÍA UNIVERSITARIA
================================================================================

--------------------------------------------------------------------------------
1. PROBLEMA SELECCIONADO
--------------------------------------------------------------------------------

Opción #9 del banco de problemas: "Aplicación para gestionar pedidos de una
cafetería escolar o universitaria".

En las cafeterías universitarias, el proceso de toma de pedidos suele ser manual,
lento y propenso a errores: los estudiantes hacen fila, los pedidos se anotan en
papel y no hay trazabilidad del estado del pedido. Esto genera demoras,
confusiones en la entrega y dificultad para llevar estadísticas de ventas.

La solución propuesta digitaliza este proceso mediante una aplicación web que
permite gestionar productos del menú, registrar clientes, crear pedidos y hacer
seguimiento del estado en tiempo real, todo con persistencia en base de datos.

--------------------------------------------------------------------------------
2. OBJETIVO DE LA SOLUCIÓN
--------------------------------------------------------------------------------

Desarrollar una aplicación web completa que permita gestionar el proceso de
pedidos en una cafetería universitaria, desde el registro de clientes y productos
hasta el seguimiento del estado de los pedidos (CRUD completo), aplicando
tecnologías de desarrollo web lado servidor (Node.js, Express y MySQL) integradas
con un frontend moderno en React + Vite.

--------------------------------------------------------------------------------
3. FUNCIONALIDADES IMPLEMENTADAS
--------------------------------------------------------------------------------

Gestión de Categorías:
- CRUD completo (crear, leer, actualizar, eliminar).
- Conteo de productos por categoría.
- Protección contra eliminación si hay productos asociados.

Gestión de Productos:
- CRUD completo del menú de productos.
- Organización por categorías.
- Control de disponibilidad (toggle activar/desactivar).
- Precios en pesos colombianos (COP).

Gestión de Clientes:
- CRUD completo de clientes.
- Registro de código de estudiante.
- Historial de pedidos por cliente.
- Validación de email único.

Gestión de Pedidos:
- Creación de pedidos con múltiples productos (carrito de compras).
- Cálculo automático de totales.
- Transacciones SQL para integridad de datos.
- Cambio de estado del pedido (Pendiente → En Preparación → Listo → Entregado).
- Cancelación de pedidos (solo los que están en estado "Pendiente").
- Visualización de detalles completos del pedido.

Dashboard y Estadísticas:
- Resumen de ventas totales.
- Conteo de pedidos, clientes y productos activos.
- Distribución de pedidos por estado.
- Ranking de productos más vendidos (top 10).
- Lista de pedidos recientes.
- Ventas semanales agrupadas por día.

Funcionalidades Adicionales:
- Interfaz responsive (adaptable a dispositivos móviles).
- Notificaciones toast para feedback al usuario.
- Validación de formularios con React Hook Form.
- Búsqueda y filtros en listados.
- Modal de detalles para pedidos y formularios de edición.
- Carrito de compras interactivo (+/- cantidades, eliminar ítem).
- Vista de menú organizada por categorías al crear pedido.
- Diseño con paleta de colores temática de cafetería.

--------------------------------------------------------------------------------
4. INTEGRANTES DEL GRUPO
--------------------------------------------------------------------------------

| # | Nombre Completo               | Código        | Semestre |
|---|-------------------------------|---------------|----------|
| 1 | Jorge de Jesus Morales Nova   | —             | 8vo      |

--------------------------------------------------------------------------------
5. TECNOLOGÍAS UTILIZADAS
--------------------------------------------------------------------------------

Backend:
- Node.js + Express (API REST)
- mysql2/promise (conexión a MySQL con pool + transacciones)
- cors, dotenv

Frontend:
- React 18 + Vite 5
- React Router DOM v6 (SPA)
- Axios (cliente HTTP)
- React Hook Form (validación de formularios)
- React Hot Toast (notificaciones)
- Lucide React (íconos SVG)

Base de Datos:
- MySQL 8.x
- 6 tablas: estado_pedido, categoria, producto, cliente, pedido, detalle_pedido
- Relaciones con claves foráneas, CHECK constraints e índices
- 2 vistas SQL para consultas optimizadas
- Datos de ejemplo precargados (30 productos, 7 clientes, 8 pedidos)

================================================================================
                        FIN DEL DOCUMENTO
================================================================================
