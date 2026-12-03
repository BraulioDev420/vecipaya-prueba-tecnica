# VeciPa'Ya - Prueba Técnica

Aplicación web desarrollada en Angular para la gestión de productos y pedidos de un comercio local.

## Objetivo

Permitir la administración de un catálogo de productos y la gestión de pedidos realizados por clientes, aplicando reglas de negocio relacionadas con inventario, estados de pedidos y persistencia de información.

---

## Tecnologías utilizadas

- Angular 21
- TypeScript
- HTML5
- CSS3
- LocalStorage
- Git y GitHub

---

## Funcionalidades implementadas

### Gestión de productos

- Crear productos.
- Consultar productos.
- Editar productos.
- Eliminar productos.
- Buscar productos por nombre.
- Validación de información.
- Gestión de estado Activo/Inactivo.

### Gestión de pedidos

- Crear pedidos.
- Seleccionar múltiples productos y cantidades.
- Cálculo automático del total.
- Consulta de pedidos registrados.
- Visualización del detalle de cada pedido.
- Actualización de estados:
  - Pendiente
  - En preparación
  - En camino
  - Entregado
  - Cancelado

### Gestión de inventario

- Descuento automático del inventario al crear un pedido.
- Validación de existencias disponibles.
- Devolución automática del inventario al cancelar un pedido pendiente o en preparación.
- Protección para evitar devolver inventario más de una vez.

---

## Reglas de negocio implementadas

- El precio de un producto debe ser mayor que cero.
- La cantidad disponible no puede ser negativa.
- Solo se pueden solicitar productos activos.
- Las cantidades deben ser enteros positivos.
- No se permite solicitar más unidades que las disponibles en inventario.
- Todo pedido debe contener al menos un producto.
- Los pedidos entregados o cancelados no pueden cambiar de estado.
- La eliminación de productos no afecta la información histórica de los pedidos.

---

## Persistencia de información

La aplicación utiliza LocalStorage para almacenar:

- Productos.
- Pedidos.
- Inventario actualizado.

La información permanece disponible incluso después de recargar la página.

---

## Características de la interfaz

- Diseño responsive.
- Navegación entre módulos de productos y pedidos.
- Formularios en ventanas modales.
- Indicadores visuales para estados de pedidos.
- Vista detallada de productos incluidos en cada pedido.

---

## Estructura del proyecto

```text
src/
│
├── app/
│   ├── core/
│   │   ├── models/
│   │   └── services/
│   │
│   ├── features/
│   │   ├── productos/
│   │   └── pedidos/
│   │
│   └── app.routes.ts
│
└── styles.css
```

---

## Instalación y ejecución

### Clonar repositorio

```bash
git clone https://github.com/BraulioDev420/vecipaya-prueba-tecnica
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar proyecto

```bash
ng serve
```

Abrir en el navegador:

```text
http://localhost:4200
```

---

## Evidencia de funcionamiento

El repositorio incluye capturas de pantalla donde se muestran:

- Gestión de productos.
- Creación y edición de productos.
- Gestión de pedidos.
- Creación de pedidos.
- Visualización de detalles.
- Actualización de estados.
- Control de inventario.

Las capturas del funcionamiento de la aplicación se encuentran en:

docs/capturas/
---

## Dificultades encontradas

Durante el desarrollo se presentaron principalmente los siguientes retos:

- Sincronizar la actualización automática de las vistas después de crear pedidos o productos.
- Implementar correctamente la devolución de inventario al cancelar pedidos.
- Mantener la información histórica de los pedidos aunque un producto fuera eliminado posteriormente.
- Gestionar la persistencia de datos utilizando LocalStorage.

Estos retos fueron resueltos mediante servicios reutilizables, comunicación entre componentes mediante eventos y una estructura modular basada en Angular.

---

## Autor: BraulioDev420

Prueba técnica desarrollada para el proceso de selección de practicantes de VeciPa'Ya.
