-- ============================================================
-- Script de Base de Datos - Sistema de Gestión de Cafetería
-- Autor: Jorge de Jesus Morales Nova
-- 8vo Semestre - Ingeniería de Sistemas
-- ============================================================

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS bd_cafeteria;
USE bd_cafeteria;

-- ============================================================
-- TABLA: estado_pedido
-- Estados posibles de un pedido
-- ============================================================
CREATE TABLE estado_pedido (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(30) NOT NULL UNIQUE,
    color VARCHAR(7) DEFAULT '#6c757d',
    descripcion VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar estados de pedido
INSERT INTO estado_pedido (nombre, color, descripcion) VALUES
('Pendiente', '#ffc107', 'Pedido recibido, pendiente de preparación'),
('En Preparación', '#0dcaf0', 'Pedido siendo preparado en cocina'),
('Listo', '#198754', 'Pedido listo para entregar'),
('Entregado', '#0d6efd', 'Pedido entregado al cliente'),
('Cancelado', '#dc3545', 'Pedido cancelado');

-- ============================================================
-- TABLA: categoria
-- Categorías de productos del menú
-- ============================================================
CREATE TABLE categoria (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(200),
    icono VARCHAR(50),
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar categorías
INSERT INTO categoria (nombre, descripcion, icono) VALUES
('Bebidas Calientes', 'Cafés, chocolates y bebientes calientes', '☕'),
('Bebidas Frías', 'Jugos, smoothies y bebientes frías', '🧊'),
('Panadería', 'Panes, pasteles y postres', '🥐'),
('Comida Rápida', 'Sándwiches, hamburguesas y snacks', '🍔'),
('Ensaladas', 'Ensaladas frescas y saludables', '🥗'),
('Combos', 'Combos especiales y promociones', '🍱');

-- ============================================================
-- TABLA: producto
-- Productos disponibles en el menú
-- ============================================================
CREATE TABLE producto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    precio DECIMAL(10, 2) NOT NULL,
    imagen VARCHAR(255),
    id_categoria INT NOT NULL,
    disponible BOOLEAN DEFAULT TRUE,
    destacado BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_producto_categoria FOREIGN KEY (id_categoria)
        REFERENCES categoria(id) ON DELETE RESTRICT,
    
    CONSTRAINT chk_precio_positivo CHECK (precio > 0)
);

-- Insertar productos de ejemplo
INSERT INTO producto (nombre, descripcion, precio, id_categoria, disponible, destacado) VALUES
-- Bebidas Calientes
('Café Americano', 'Café negro suave y aromático', 2500.00, 1, TRUE, TRUE),
('Café con Leche', 'Café con leche cremosa', 3000.00, 1, TRUE, TRUE),
('Cappuccino', 'Espresso con leche espumada', 3500.00, 1, TRUE, FALSE),
('Mocaccino', 'Café con chocolate y crema', 4000.00, 1, TRUE, FALSE),
('Chocolate Caliente', 'Chocolate cremoso con crema', 3500.00, 1, TRUE, FALSE),
('Té Verde', 'Té verde natural', 2000.00, 1, TRUE, FALSE),

-- Bebidas Frías
('Jugo de Naranja', 'Jugo natural de naranja', 3000.00, 2, TRUE, TRUE),
('Jugo de Mango', 'Jugo natural de mango', 3000.00, 2, TRUE, FALSE),
('Smoothie de Fresa', 'Smoothie cremoso de fresa', 4000.00, 2, TRUE, TRUE),
('Smoothie de Banano', 'Smoothie cremoso de banano', 3800.00, 2, TRUE, FALSE),
('Limonada', 'Limonada fresca con hielo', 2500.00, 2, TRUE, FALSE),
('Café Frío', 'Café helado con leche', 3500.00, 2, TRUE, FALSE),

-- Panadería
('Croissant', 'Croissant fresco y crujiente', 2500.00, 3, TRUE, TRUE),
('Muffin de Chocolate', 'Muffin con chips de chocolate', 3000.00, 3, TRUE, FALSE),
('Dona Glaseada', 'Dona con cobertura dulce', 2000.00, 3, TRUE, FALSE),
('Brownie', 'Brownie de chocolate denso', 3500.00, 3, TRUE, TRUE),
('Cheesecake', 'Porción de cheesecake', 4000.00, 3, TRUE, FALSE),
('Empanada', 'Empanada de pollo o carne', 3000.00, 3, TRUE, FALSE),

-- Comida Rápida
('Sándwich de Pollo', 'Sándwich con pollo grillé', 5500.00, 4, TRUE, TRUE),
('Hamburguesa Clásica', 'Hamburguesa con todos los ingredientes', 6500.00, 4, TRUE, TRUE),
('Hot Dog', 'Perro caliente con salsas', 4000.00, 4, TRUE, FALSE),
('Papas Fritas', 'Porción de papas crujientes', 3000.00, 4, TRUE, FALSE),
('Nachos', 'Nachos con queso y guacamole', 4500.00, 4, TRUE, FALSE),
('Alitas BBQ', 'Alitas de pollo con salsa BBQ', 7000.00, 4, TRUE, FALSE),

-- Ensaladas
('Ensalada César', 'Lechuga, pollo y aderezo césar', 5500.00, 5, TRUE, TRUE),
('Ensalada de Frutas', 'Mix de frutas frescas', 4000.00, 5, TRUE, FALSE),
('Ensalada Griega', 'Vegetales con queso feta', 5000.00, 5, TRUE, FALSE),
('Bowl Saludable', 'Bowl con quinoa y vegetales', 6500.00, 5, TRUE, TRUE),

-- Combos
('Combo Estudiante', 'Café + Croissant', 4500.00, 6, TRUE, TRUE),
('Combo Ejecutivo', 'Sándwich + Bebida', 7000.00, 6, TRUE, TRUE),
('Combo Dulce', 'Brownie + Cappuccino', 6000.00, 6, TRUE, FALSE),
('Combo Familiar', '4 Hamburguesas + Papas', 22000.00, 6, TRUE, FALSE);

-- ============================================================
-- TABLA: cliente
-- Clientes registrados en el sistema
-- ============================================================
CREATE TABLE cliente (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    telefono VARCHAR(20),
    codigo_estudiante VARCHAR(20),
    notas TEXT,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar clientes de ejemplo
INSERT INTO cliente (nombre, email, telefono, codigo_estudiante) VALUES
('Jorge de Jesus Morales Nova', 'jorge.morales@universidad.edu', '3001234567', 'ING2024001'),
('María García López', 'maria.garcia@universidad.edu', '3002345678', 'DER2024002'),
('Carlos Rodríguez Pérez', 'carlos.rodriguez@universidad.edu', '3003456789', 'MED2024003'),
('Ana Martínez Sánchez', 'ana.martinez@universidad.edu', '3004567890', 'PSI2024004'),
('Luis Hernández Torres', 'luis.hernandez@universidad.edu', '3005678901', 'ADM2024005'),
('Profesor Juan Santos', 'j.santos@universidad.edu', '3006789012', NULL),
('Biblioteca Central', 'biblioteca@universidad.edu', '3007890123', NULL);

-- ============================================================
-- TABLA: pedido
-- Registro de pedidos realizados
-- ============================================================
CREATE TABLE pedido (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total DECIMAL(12, 2) NOT NULL,
    notas TEXT,
    id_estado INT DEFAULT 1,
    tiempo_estimado INT DEFAULT 15,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_pedido_cliente FOREIGN KEY (id_cliente)
        REFERENCES cliente(id) ON DELETE RESTRICT,
    
    CONSTRAINT fk_pedido_estado FOREIGN KEY (id_estado)
        REFERENCES estado_pedido(id) ON DELETE RESTRICT,
    
    CONSTRAINT chk_total_positivo CHECK (total >= 0)
);

-- ============================================================
-- TABLA: detalle_pedido
-- Detalle de productos en cada pedido
-- ============================================================
CREATE TABLE detalle_pedido (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(12, 2) NOT NULL,
    notas VARCHAR(255),
    
    CONSTRAINT fk_detalle_pedido FOREIGN KEY (id_pedido)
        REFERENCES pedido(id) ON DELETE CASCADE,
    
    CONSTRAINT fk_detalle_producto FOREIGN KEY (id_producto)
        REFERENCES producto(id) ON DELETE RESTRICT,
    
    CONSTRAINT chk_cantidad_positiva CHECK (cantidad > 0),
    CONSTRAINT chk_subtotal_positivo CHECK (subtotal >= 0)
);

-- ============================================================
-- Insertar pedidos de ejemplo
-- ============================================================

-- Pedido 1
INSERT INTO pedido (id_cliente, total, notas, id_estado, fecha) VALUES
(1, 10000.00, 'Sin azúcar en el café', 4, DATE_SUB(NOW(), INTERVAL 5 DAY)),
(2, 7500.00, 'Para llevar', 4, DATE_SUB(NOW(), INTERVAL 4 DAY)),
(3, 22000.00, 'Combo familiar para compartir', 4, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(1, 4500.00, NULL, 4, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(4, 7000.00, 'Sin cebolla en el sándwich', 3, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(5, 3500.00, NULL, 2, DATE_SUB(NOW(), INTERVAL 3 HOUR)),
(1, 6000.00, 'Para recoger en 15 minutos', 1, NOW()),
(6, 5500.00, 'Entregar en oficina de profesores', 1, NOW());

-- Detalles de pedidos
INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario, subtotal) VALUES
-- Pedido 1
(1, 2, 2, 3000.00, 6000.00),
(1, 13, 1, 2500.00, 2500.00),
(1, 14, 1, 3000.00, 3000.00),
-- Pedido 2
(2, 23, 1, 5500.00, 5500.00),
(2, 8, 1, 3000.00, 3000.00),
-- Pedido 3
(3, 31, 1, 22000.00, 22000.00),
-- Pedido 4
(4, 28, 1, 4500.00, 4500.00),
-- Pedido 5
(5, 29, 1, 7000.00, 7000.00),
-- Pedido 6
(6, 5, 1, 3500.00, 3500.00),
-- Pedido 7
(7, 30, 1, 6000.00, 6000.00),
-- Pedido 8
(8, 26, 1, 5500.00, 5500.00);

-- ============================================================
-- CREAR ÍNDICES PARA OPTIMIZAR CONSULTAS
-- ============================================================
CREATE INDEX idx_pedido_cliente ON pedido(id_cliente);
CREATE INDEX idx_pedido_estado ON pedido(id_estado);
CREATE INDEX idx_pedido_fecha ON pedido(fecha);
CREATE INDEX idx_producto_categoria ON producto(id_categoria);
CREATE INDEX idx_detalle_pedido ON detalle_pedido(id_pedido);
CREATE INDEX idx_detalle_producto ON detalle_pedido(id_producto);

-- ============================================================
-- VISTAS ÚTILES
-- ============================================================

-- Vista de pedidos con información completa
CREATE VIEW vw_pedidos_completos AS
SELECT 
    p.id,
    p.fecha,
    p.total,
    p.notas,
    c.nombre as cliente,
    c.telefono,
    e.nombre as estado,
    e.color as estado_color
FROM pedido p
JOIN cliente c ON p.id_cliente = c.id
JOIN estado_pedido e ON p.id_estado = e.id;

-- Vista de productos disponibles
CREATE VIEW vw_productos_menu AS
SELECT 
    p.id,
    p.nombre,
    p.descripcion,
    p.precio,
    p.destacado,
    c.nombre as categoria,
    c.icono as categoria_icono
FROM producto p
JOIN categoria c ON p.id_categoria = c.id
WHERE p.disponible = TRUE AND c.activo = TRUE;

-- ============================================================
-- FIN DEL SCRIPT
-- ============================================================
