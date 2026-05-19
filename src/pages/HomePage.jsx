import { Link } from "react-router";

function HomePage() {
  return (
    <section className="hero">
      <div>
        <p className="eyebrow">React JS con Vite</p>
        <h2>Gestor académico de tareas</h2>
        <p>
          Esta versión está diseñada para enseñar React de forma progresiva sin hooks
          personalizados y sin useMemo. La lógica queda visible en los componentes para
          facilitar la explicación en clase.
        </p>
        <Link className="primary-link" to="/tasks">
          Ir al tablero de tareas
        </Link>
      </div>

      <aside className="hero-card">
        <h3>Temas aplicados</h3>
        <ul>
          <li>Componentes y props</li>
          <li>Eventos y formularios controlados</li>
          <li>useState, useEffect, useContext y useReducer</li>
          <li>React Router</li>
          <li>localStorage y pruebas básicas</li>
        </ul>
      </aside>
    </section>
  );
}

export default HomePage;
