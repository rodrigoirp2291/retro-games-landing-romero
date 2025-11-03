# 🕹️ RETRO GAMES STORE - Landing Page

## Descripción

Tienda online de videojuegos retro con una estética nostálgica de los años 80-90. Este proyecto es la primera entrega del curso de React, enfocado en crear los componentes base para un e-commerce especializado en consolas clásicas, juegos vintage y accesorios retro.

## 🎮 Temática y Diseño

- **Estilo**: Videojuegos retro con estética de los 80s-90s
- **Paleta de colores**:
  - Azul marino oscuro (#1a1a2e, #16213e, #0f3460)
  - Coral brillante (#ff6b6b)
  - Verde agua (#4ecdc4)
  - Gradientes nostálgicos
- **Tipografía**: Courier New (estilo pixel/terminal)
- **Efectos**: Animaciones, brillos, scanlines y efectos retro

## 🚀 Componentes Desarrollados

### NavBar

- **Ubicación**: `src/components/NavBar.js`
- **Descripción**: Barra de navegación con estética gaming retro
  - Logo "RETRO GAMES STORE" con animación
  - Enlaces de navegación con iconos (🏠 Inicio, 🎮 Consolas, 💿 Juegos, 🎯 Accesorios, 📞 Contacto)
  - Efectos hover con scanlines
  - CartWidget integrado
- **Renderizado en**: App.js

### CartWidget

- **Ubicación**: `src/components/CartWidget.js`
- **Descripción**: Widget del carrito de compras que muestra:
  - Ícono del carrito (🛒)
  - Contador de productos (hardcodeado en 3)
- **Renderizado en**: NavBar.js

### ItemListContainer

- **Ubicación**: `src/components/ItemListContainer.js`
- **Descripción**: Contenedor principal que mostrará el catálogo de productos
- **Props utilizadas**:
  - `greeting`: String que se muestra como título de bienvenida
- **Renderizado en**: App.js

## Estructura del Proyecto

```
src/
├── components/
│   ├── NavBar.js
│   ├── NavBar.css
│   ├── CartWidget.js
│   ├── CartWidget.css
│   ├── ItemListContainer.js
│   └── ItemListContainer.css
├── App.js
├── App.css
├── index.js
└── index.css
```

## Características Implementadas

- ✅ Estructura de componentes organizada
- ✅ NavBar con enlaces de navegación y logo
- ✅ CartWidget integrado en NavBar
- ✅ ItemListContainer con uso de props
- ✅ Estilos CSS responsivos
- ✅ Diseño moderno y atractivo

## Tecnologías Utilizadas

- React 18.2.0
- CSS3 (Flexbox, Grid)
- JavaScript ES6+

## Instalación y Ejecución

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar el proyecto:

```bash
npm start
```

3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador

## Uso de Props

El componente `ItemListContainer` recibe una prop llamada `greeting` que se utiliza para mostrar el mensaje de bienvenida:

```jsx
<ItemListContainer greeting="¡Bienvenido a Mi E-commerce!" />
```

## Próximos Pasos

- Implementar funcionalidad del carrito
- Agregar productos reales
- Implementar navegación entre páginas
- Conectar con backend/API

## Autor

Rodrigo Romero - Curso React CoderHouse
