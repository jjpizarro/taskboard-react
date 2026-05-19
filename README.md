# TaskBoard App — React + Vite

Ejemplo completo listo para usar del proyecto **TaskBoard App — Gestor académico de tareas**.

Esta versión fue creada para enseñar React JS con Vite desde un nivel básico hasta intermedio, evitando dos elementos intencionalmente:

- No usa hooks personalizados.
- No usa `useMemo`.

La idea es que los estudiantes puedan ver la lógica directamente en los componentes y comprender con claridad el flujo de datos.

## Funcionalidades

- Crear tareas académicas.
- Validar formularios.
- Listar tareas.
- Marcar tareas como completadas o pendientes.
- Eliminar tareas.
- Cambiar prioridad de una tarea.
- Filtrar por texto, estado, prioridad y curso.
- Ver estadísticas generales.
- Navegar entre páginas con React Router.
- Ver detalle de una tarea mediante una ruta dinámica.
- Consultar usuarios externos con `fetch`.
- Persistir tareas en `localStorage`.
- Ejecutar pruebas básicas con Vitest y React Testing Library.

## Stack técnico

- React
- Vite
- JavaScript
- React Router
- Context API
- `useState`
- `useEffect`
- `useContext`
- `useReducer`
- Vitest
- React Testing Library
- CSS

## Estructura

```txt
src/
├── components/
│   ├── Header.jsx
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   ├── TaskCard.jsx
│   ├── TaskFilters.jsx
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   └── TaskStats.jsx
├── context/
│   └── TaskContext.jsx
├── data/
│   ├── courses.js
│   └── initialTasks.js
├── pages/
│   ├── AboutPage.jsx
│   ├── CoursesPage.jsx
│   ├── HomePage.jsx
│   ├── NotFoundPage.jsx
│   ├── TaskDetailPage.jsx
│   ├── TasksPage.jsx
│   └── UsersPage.jsx
├── reducers/
│   └── taskReducer.js
├── services/
│   └── userService.js
├── test/
│   └── setupTests.js
├── App.jsx
├── main.jsx
└── index.css
```

## Cómo ejecutar

```bash
npm install
npm run dev
```

Luego abre la URL que Vite muestre en la terminal, normalmente:

```txt
http://localhost:5173
```

## Ejecutar pruebas

```bash
npm run test:run
```

## Ejecutar build de producción

```bash
npm run build
npm run preview
```

## Nota didáctica

Aunque el proyecto usa hooks nativos de React como `useState`, `useEffect`, `useContext` y `useReducer`, no define hooks personalizados como `useTasks`, `useUsers` o `useTaskContext`.

También calcula estadísticas y filtros directamente dentro de los componentes, sin usar `useMemo`, para mantener el ejemplo más transparente para estudiantes que están iniciando.
