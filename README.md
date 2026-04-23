# YouTube Clone - React

Una interfaz visual similar a YouTube creada con React. Este proyecto incluye únicamente las funcionalidades visuales de la plataforma, sin backend ni funcionalidad de reproducción de videos.

## Características

✨ **Diseño Responsivo**
- Interfaz adaptable a desktop, tablet y móvil
- Grid de videos que se ajusta automáticamente al tamaño de pantalla

🎨 **Tema Oscuro**
- Diseño oscuro auténtico como YouTube original
- Scrollbars personalizadas
- Animaciones suaves en hover

🧩 **Componentes Modulares**
- Header con logo, búsqueda y controles
- Sidebar expandible/colapsable con navegación
- Grid de videos responsivo
- Tarjetas de video interactivas

⚡ **Funcionalidades Visuales**
- Efectos hover en videos y botones
- Sidebar colapsable
- Filtros de categorías interactivos
- Avatar de canales
- Información de vistas y fechas de publicación

## Tecnologías

- **React 18** - Librería para construir interfaces
- **CSS3** - Estilos y animaciones
- **React Icons** - Iconos de Feather UI
- **React Scripts** - Herramientas de build para Create React App

## Instalación

1. Clona el repositorio
```bash
git clone https://github.com/tu-usuario/youtube-clone.git
cd youtube-clone
```

2. Instala las dependencias
```bash
npm install
```

3. Inicia el servidor de desarrollo
```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## Estructura del Proyecto

```
src/
├── components/
│   ├── Header.js           # Barra superior con búsqueda
│   ├── Header.css
│   ├── Sidebar.js          # Panel lateral de navegación
│   ├── Sidebar.css
│   ├── VideoGrid.js        # Grid de videos
│   ├── VideoGrid.css
│   ├── VideoCard.js        # Tarjeta individual de video
│   └── VideoCard.css
├── App.js                  # Componente principal
├── App.css
├── index.js                # Punto de entrada
└── index.css               # Estilos globales

public/
└── index.html              # HTML principal
```

## Componentes

### Header
Barra superior con:
- Logo de YouTube
- Menú desplegable
- Buscador
- Iconos de notificaciones y perfil

### Sidebar
Panel de navegación con:
- Inicio, Explorar, Suscripciones
- Historial, Tus vídeos, Música
- Tendencias, Noticias, En directo
- Opción de colapsar/expandir

### VideoGrid
Cuadrícula principal con:
- Filtros de categorías
- Grid responsive
- 10 videos de ejemplo

### VideoCard
Tarjeta de video con:
- Miniatura con efecto hover
- Duración del video
- Avatar del canal
- Información del canal
- Vistas y fecha de publicación

## Scripts Disponibles

```bash
npm start       # Inicia el servidor de desarrollo
npm build       # Crea la versión de producción
npm test        # Ejecuta los tests
```

## Mejoras Futuras

- [ ] Funcionalidad de reproducción de videos
- [ ] Sistema de búsqueda dinámico
- [ ] Filtros funcionales
- [ ] Página de detalles de video
- [ ] Autenticación de usuario
- [ ] Historial de búsqueda
- [ ] Recomendaciones personalizadas

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## Autor

Ernesto Ruiz - [GitHub](https://github.com/tu-usuario)
