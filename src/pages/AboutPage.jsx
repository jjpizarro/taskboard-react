function AboutPage() {
  return (
    <section className="detail-card">
      <p className="eyebrow">Propósito didáctico</p>
      <h2>Acerca del proyecto</h2>
      <p>
        TaskBoard App es un ejemplo académico para enseñar React JS con Vite desde
        nivel básico hasta intermedio. Esta variante evita hooks personalizados y
        evita useMemo para que los estudiantes puedan seguir el flujo de datos de
        forma explícita dentro de los componentes.
      </p>

      <h3>Incluye</h3>
      <ul>
        <li>Componentes funcionales</li>
        <li>Props y eventos</li>
        <li>Formularios controlados</li>
        <li>useState, useEffect, useContext y useReducer</li>
        <li>React Router</li>
        <li>Persistencia en localStorage</li>
        <li>Pruebas con Vitest y React Testing Library</li>
      </ul>
    </section>
  );
}

export default AboutPage;
