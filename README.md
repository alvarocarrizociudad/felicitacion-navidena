# Felicitación navideña con Astro y React

Página de felicitación hecha por Álvaro con Astro y React: un árbol de Navidad con luces que se encienden al pulsarlas y una tarjeta con el mensaje.

## Cómo ejecutar el proyecto

Requisitos: Node.js y npm.

```bash
npm install
npm run dev
```

Después abre http://localhost:4321 en el navegador.

## Estructura de archivos

```
├── astro.config.mjs          # Activa la integración de React
├── public/favicon.svg
└── src/
    ├── components/
    │   ├── Header.astro        # Cabecera (props: titulo, subtitulo)
    │   ├── GreetingCard.astro  # Tarjeta (props: para, mensaje, de)
    │   ├── Footer.astro        # Pie (prop: autor)
    │   └── react/
    │       ├── Arbol.jsx       # Componente React con las luces
    │       └── Arbol.css
    ├── layouts/Layout.astro    # Estructura HTML base
    ├── pages/index.astro       # Página principal
    └── styles/global.css       # Estilos globales
```

## Componentes usados

**Astro** (se generan en el servidor, sin JavaScript en el navegador):
- `Header`: muestra el título y el subtítulo que recibe por props.
- `GreetingCard`: muestra el mensaje de felicitación (props `para`, `mensaje`, `de`).
- `Footer`: muestra el autor (prop `autor`).

**React** (con `client:load` para que funcione en el navegador):
- `Arbol`: dibuja el árbol con 8 luces. Usa `useState` para saber qué luces están encendidas. Recibe por props el mensaje que aparece cuando se encienden todas.

## Diseño

CSS propio: variables y estilos globales en `global.css` y estilos de cada componente dentro de su archivo. El diseño es responsive: en móvil las dos partes van una debajo de otra y en ordenador, en dos columnas.
