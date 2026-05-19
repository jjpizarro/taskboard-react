import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="empty-state">
      <h2>Página no encontrada</h2>
      <p>La ruta solicitada no existe.</p>
      <Link className="primary-link" to="/">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NotFoundPage;
