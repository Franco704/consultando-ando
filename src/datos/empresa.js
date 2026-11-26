/* Base "empresa": el esquema de los TP 2 y 3 (empresa de materiales de construcción), con datos armados para que
   cada consulta de los TP tenga un resultado interesante: un departamento sin empleados, otro sin proyectos,
   empleados que ganan más que su gerente, artículos nunca vendidos o bajo el stock mínimo, un proveedor sin órdenes
   y un artículo vendido en todas las sucursales (para la división). */
export const EMPRESA = {
  id: 'empresa',
  nombre: 'Empresa',
  descripcion: 'El esquema de los TP 2 y 3: departamentos, empleados, proyectos, ventas y compras.',
  tablas: ['departamento', 'empleado', 'proyecto', 'asignacion', 'cliente', 'proveedor', 'articulo', 'factura_venta', 'detalle_fv', 'orden_compra', 'detalle_oc'],
  sql: `
PRAGMA foreign_keys = ON;
CREATE TABLE departamento (
  id          INTEGER PRIMARY KEY,
  nombre      VARCHAR(30) NOT NULL UNIQUE,
  ubicacion   VARCHAR(40),
  telefono    VARCHAR(20),
  gerente_dni INTEGER
);
CREATE TABLE empleado (
  dni           INTEGER PRIMARY KEY,
  nombre        VARCHAR(30) NOT NULL,
  apellido      VARCHAR(30) NOT NULL,
  fecha_nac     DATE,
  salario       DECIMAL(12,2) CHECK (salario > 0),
  fecha_ingreso DATE,
  depto_id      INTEGER REFERENCES departamento(id) ON DELETE SET NULL
);
CREATE TABLE proyecto (
  id           INTEGER PRIMARY KEY,
  nombre       VARCHAR(40) NOT NULL,
  presupuesto  DECIMAL(14,2),
  fecha_inicio DATE,
  fecha_fin    DATE,
  depto_id     INTEGER NOT NULL REFERENCES departamento(id),
  CHECK (fecha_fin IS NULL OR fecha_fin >= fecha_inicio)
);
CREATE TABLE asignacion (
  empleado_dni     INTEGER NOT NULL REFERENCES empleado(dni) ON DELETE CASCADE,
  proyecto_id      INTEGER NOT NULL REFERENCES proyecto(id),
  horas            INTEGER CHECK (horas >= 0),
  rol              VARCHAR(20),
  fecha_asignacion DATE,
  PRIMARY KEY (empleado_dni, proyecto_id)
);
CREATE TABLE cliente (
  cuit          VARCHAR(13) PRIMARY KEY,
  razon_social  VARCHAR(50) NOT NULL,
  localidad     VARCHAR(40),
  provincia     VARCHAR(30),
  condicion_iva VARCHAR(25) CHECK (condicion_iva IN ('Responsable Inscripto', 'Monotributista', 'Consumidor Final'))
);
CREATE TABLE proveedor (
  cuit         VARCHAR(13) PRIMARY KEY,
  razon_social VARCHAR(50) NOT NULL,
  ciudad       VARCHAR(40),
  provincia    VARCHAR(30),
  rubro        VARCHAR(30),
  ranking      INTEGER CHECK (ranking BETWEEN 1 AND 5)
);
CREATE TABLE articulo (
  codigo       INTEGER PRIMARY KEY,
  descripcion  VARCHAR(60) NOT NULL,
  precio_venta DECIMAL(12,2) CHECK (precio_venta > 0),
  precio_costo DECIMAL(12,2),
  stock        INTEGER DEFAULT 0,
  stock_minimo INTEGER DEFAULT 0,
  rubro        VARCHAR(30)
);
CREATE TABLE factura_venta (
  numero       INTEGER PRIMARY KEY,
  fecha        DATE NOT NULL,
  cliente_cuit VARCHAR(13) NOT NULL REFERENCES cliente(cuit),
  vendedor_dni INTEGER REFERENCES empleado(dni),
  total_neto   DECIMAL(14,2),
  iva          DECIMAL(14,2),
  total_bruto  DECIMAL(14,2),
  forma_pago   VARCHAR(15),
  sucursal     VARCHAR(20)
);
CREATE TABLE detalle_fv (
  factura_numero  INTEGER NOT NULL REFERENCES factura_venta(numero) ON DELETE CASCADE,
  articulo_codigo INTEGER NOT NULL REFERENCES articulo(codigo),
  cantidad        INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario DECIMAL(12,2) NOT NULL,
  subtotal        DECIMAL(14,2),
  PRIMARY KEY (factura_numero, articulo_codigo)
);
CREATE TABLE orden_compra (
  numero         INTEGER PRIMARY KEY,
  fecha          DATE NOT NULL,
  proveedor_cuit VARCHAR(13) NOT NULL REFERENCES proveedor(cuit),
  estado         VARCHAR(12) CHECK (estado IN ('Pendiente', 'Recibida', 'Anulada')),
  condicion_pago VARCHAR(20),
  total          DECIMAL(14,2)
);
CREATE TABLE detalle_oc (
  orden_numero    INTEGER NOT NULL REFERENCES orden_compra(numero) ON DELETE CASCADE,
  articulo_codigo INTEGER NOT NULL REFERENCES articulo(codigo),
  cantidad        INTEGER NOT NULL,
  precio_unitario DECIMAL(12,2) NOT NULL,
  PRIMARY KEY (orden_numero, articulo_codigo)
);
INSERT INTO departamento VALUES
 (1, 'Ventas', 'Casa central', '0381 421 1001', 20111222),
 (2, 'IT', 'Casa central', '0381 421 1002', 25333444),
 (3, 'Compras', 'Depósito norte', '0381 421 1003', 27555666),
 (4, 'RRHH', 'Casa central', '0381 421 1004', 30777888),
 (5, 'Logística', 'Depósito sur', '0381 421 1005', NULL);
INSERT INTO empleado VALUES
 (20111222, 'Marta', 'Juárez', '1968-04-12', 980000, '2004-03-01', 1),
 (28123456, 'Lucas', 'Paz', '1985-09-30', 620000, '2016-08-15', 1),
 (31222333, 'Sofía', 'Ibarra', '1990-01-22', 1010000, '2019-02-01', 1),
 (33444555, 'Diego', 'Lemir', '1992-06-05', 540000, '2024-05-20', 1),
 (25333444, 'Andrea', 'Costa', '1979-11-03', 1250000, '2010-07-01', 2),
 (29888777, 'Pablo', 'Rovarini', '1987-03-14', 1400000, '2015-04-10', 2),
 (34555666, 'Julia', 'Sosa', '1995-12-01', 870000, '2025-03-03', 2),
 (36777888, 'Tomás', 'Gómez', '1998-08-19', 760000, '2025-09-01', 2),
 (27555666, 'Raúl', 'Tejerizo', '1981-02-27', 890000, '2012-01-09', 3),
 (32666777, 'Ana', 'Pérez', '1991-10-10', 560000, '2020-11-23', 3),
 (30777888, 'Carla', 'Domínguez', '1984-05-17', 830000, '2014-06-02', 4),
 (35888999, 'Nicolás', 'Seisdedos', '1996-07-07', 495000, '2023-01-16', 4),
 (26999000, 'Hugo', 'Romano', '1980-12-24', 610000, '2011-10-03', NULL);
INSERT INTO proyecto VALUES
 (1, 'Sistema Web', 4500000, '2025-02-01', NULL, 2),
 (2, 'Migración ERP', 9800000, '2024-08-01', '2025-12-31', 2),
 (3, 'App de stock', 1200000, '2025-06-01', NULL, 2),
 (4, 'Campaña invierno', 800000, '2025-04-01', '2025-08-31', 1),
 (5, 'Licitación cementos', 2300000, '2025-03-15', NULL, 3),
 (6, 'Portal de proveedores', 650000, '2025-10-01', NULL, 3);
INSERT INTO asignacion VALUES
 (25333444, 1, 30, 'Líder', '2025-02-01'), (25333444, 2, 12, 'Líder', '2024-08-01'), (25333444, 3, 8, 'Consultora', '2025-06-01'),
 (29888777, 1, 40, 'Desarrollador', '2025-02-03'), (29888777, 2, 25, 'Desarrollador', '2024-08-05'), (29888777, 3, 35, 'Desarrollador', '2025-06-02'),
 (34555666, 1, 18, 'Tester', '2025-03-10'), (34555666, 3, 22, 'Desarrolladora', '2025-06-10'),
 (36777888, 2, 10, 'Analista', '2025-09-05'),
 (28123456, 4, 25, 'Ejecutivo', '2025-04-01'), (31222333, 4, 15, 'Coordinadora', '2025-04-01'), (31222333, 1, 6, 'Usuaria clave', '2025-02-15'),
 (27555666, 5, 20, 'Líder', '2025-03-15'), (32666777, 5, 28, 'Analista', '2025-03-20'), (32666777, 6, 9, 'Analista', '2025-10-01');
INSERT INTO cliente VALUES
 ('30-71234567-8', 'Constructora del Norte S.A.', 'San Miguel de Tucumán', 'Tucumán', 'Responsable Inscripto'),
 ('30-70999888-1', 'Obras Yerba Buena S.R.L.', 'Yerba Buena', 'Tucumán', 'Responsable Inscripto'),
 ('20-28777666-3', 'Martín Albornoz', 'Tafí Viejo', 'Tucumán', 'Monotributista'),
 ('27-33111222-4', 'Laura Ferreyra', 'Salta', 'Salta', 'Consumidor Final'),
 ('30-71555444-9', 'Hormigones Calchaquí S.A.', 'Cafayate', 'Salta', 'Responsable Inscripto'),
 ('20-40123123-5', 'Jorge Valdez', 'San Salvador de Jujuy', 'Jujuy', 'Consumidor Final');
INSERT INTO proveedor VALUES
 ('30-50111222-3', 'Cementos Avellaneda', 'Olavarría', 'Buenos Aires', 'Cemento', 5),
 ('30-60222333-4', 'Caños del Tucumán', 'San Miguel de Tucumán', 'Tucumán', 'Caños', 4),
 ('30-70333444-5', 'Eléctrica Norte', 'Salta', 'Salta', 'Electricidad', 3),
 ('30-80444555-6', 'Sanitarios Andinos', 'San Salvador de Jujuy', 'Jujuy', 'Caños', 2),
 ('30-90555666-7', 'Pinturerías Aconquija', 'Concepción', 'Tucumán', 'Pinturas', 4);
INSERT INTO articulo VALUES
 (101, 'Cemento Portland 50 kg', 12500, 9800, 1400, 300, 'Cemento'),
 (102, 'Cal hidratada 25 kg', 5200, 3900, 120, 150, 'Cemento'),
 (103, 'Arena fina m3', 38000, 29000, 60, 20, 'Áridos'),
 (201, 'Caño PVC 110 mm x 4 m', 21000, 15500, 85, 40, 'Caños'),
 (202, 'Caño termofusión 20 mm', 6800, 4700, 30, 50, 'Caños'),
 (301, 'Cable unipolar 2,5 mm x 100 m', 64000, 48000, 1100, 100, 'Electricidad'),
 (302, 'Disyuntor diferencial 40 A', 42000, 31000, 12, 10, 'Electricidad'),
 (303, 'Tomacorriente doble', 4800, 3100, 400, 60, 'Electricidad'),
 (401, 'Látex interior 20 l', 98000, 71000, 25, 30, 'Pinturas'),
 (402, 'Rodillo antigota', 9500, 6200, 70, 20, 'Pinturas');
INSERT INTO factura_venta (numero, fecha, cliente_cuit, vendedor_dni, forma_pago, sucursal) VALUES
 (1001, '2025-07-03', '30-71234567-8', 28123456, 'Transferencia', 'Centro'),
 (1002, '2025-07-15', '20-28777666-3', 33444555, 'Efectivo', 'Yerba Buena'),
 (1003, '2025-08-02', '30-70999888-1', 31222333, 'Cheque', 'Centro'),
 (1004, '2025-08-20', '27-33111222-4', 33444555, 'Tarjeta', 'Salta'),
 (1005, '2025-09-11', '30-71555444-9', 31222333, 'Transferencia', 'Salta'),
 (1006, '2025-09-28', '30-71234567-8', 28123456, 'Transferencia', 'Centro'),
 (1007, '2025-10-06', '20-40123123-5', 33444555, 'Efectivo', 'Yerba Buena'),
 (1008, '2025-10-22', '30-70999888-1', 28123456, 'Cheque', 'Yerba Buena'),
 (1009, '2025-11-04', '30-71234567-8', 31222333, 'Transferencia', 'Centro'),
 (1010, '2025-11-18', '27-33111222-4', 28123456, 'Tarjeta', 'Salta');
INSERT INTO detalle_fv (factura_numero, articulo_codigo, cantidad, precio_unitario) VALUES
 (1001, 101, 120, 12500), (1001, 201, 20, 21000), (1001, 301, 4, 64000),
 (1002, 101, 10, 12500), (1002, 303, 12, 4800),
 (1003, 101, 60, 12500), (1003, 103, 8, 38000), (1003, 402, 6, 9500),
 (1004, 101, 2, 12500), (1004, 401, 2, 98000), (1004, 402, 2, 9500),
 (1005, 301, 10, 64000), (1005, 302, 3, 42000), (1005, 201, 15, 21000),
 (1006, 101, 200, 12500), (1006, 102, 40, 5200), (1006, 303, 30, 4800),
 (1007, 303, 5, 4800), (1007, 402, 1, 9500),
 (1008, 401, 6, 98000), (1008, 301, 2, 64000),
 (1009, 101, 150, 12500), (1009, 103, 12, 38000),
 (1010, 303, 8, 4800);
UPDATE detalle_fv SET subtotal = cantidad * precio_unitario;
UPDATE factura_venta SET total_neto = (SELECT SUM(subtotal) FROM detalle_fv d WHERE d.factura_numero = factura_venta.numero);
UPDATE factura_venta SET iva = ROUND(total_neto * 0.21, 2), total_bruto = ROUND(total_neto * 1.21, 2);
INSERT INTO orden_compra (numero, fecha, proveedor_cuit, estado, condicion_pago) VALUES
 (501, '2025-06-10', '30-50111222-3', 'Recibida', '30 días'),
 (502, '2025-08-05', '30-60222333-4', 'Recibida', 'Contado'),
 (503, '2025-09-12', '30-70333444-5', 'Pendiente', '60 días'),
 (504, '2025-10-01', '30-50111222-3', 'Pendiente', '30 días'),
 (505, '2025-11-02', '30-60222333-4', 'Anulada', 'Contado');
INSERT INTO detalle_oc VALUES
 (501, 101, 800, 9500), (501, 102, 200, 3800),
 (502, 201, 60, 15000), (502, 202, 80, 4500),
 (503, 301, 50, 47000), (503, 302, 20, 30500), (503, 303, 300, 3000),
 (504, 101, 600, 9700),
 (505, 201, 30, 15200);
UPDATE orden_compra SET total = (SELECT SUM(cantidad * precio_unitario) FROM detalle_oc d WHERE d.orden_numero = orden_compra.numero);
`,
};
