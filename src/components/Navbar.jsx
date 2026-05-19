import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <NavLink to="/">Inicio</NavLink>
      <NavLink to="/tasks">Tareas</NavLink>
      <NavLink to="/courses">Cursos</NavLink>
      <NavLink to="/users">Usuarios</NavLink>
      <NavLink to="/about">Acerca de</NavLink>
    </nav>
  );
}

export default Navbar;
