function TaskFilters({
  searchText,
  statusFilter,
  priorityFilter,
  courseFilter,
  courses,
  onSearchTextChange,
  onStatusFilterChange,
  onPriorityFilterChange,
  onCourseFilterChange,
  onClearFilters
}) {
  return (
    <section className="filters-panel" aria-label="Filtros de tareas">
      <h2>Filtros</h2>

      <div className="filters-grid">
        <input
          type="search"
          placeholder="Buscar por título o descripción"
          value={searchText}
          onChange={(event) => onSearchTextChange(event.target.value)}
        />

        <select value={statusFilter} onChange={(event) => onStatusFilterChange(event.target.value)}>
          <option value="ALL">Todos los estados</option>
          <option value="COMPLETED">Completadas</option>
          <option value="PENDING">Pendientes</option>
        </select>

        <select value={priorityFilter} onChange={(event) => onPriorityFilterChange(event.target.value)}>
          <option value="ALL">Todas las prioridades</option>
          <option value="HIGH">Alta</option>
          <option value="MEDIUM">Media</option>
          <option value="LOW">Baja</option>
        </select>

        <select value={courseFilter} onChange={(event) => onCourseFilterChange(event.target.value)}>
          <option value="ALL">Todos los cursos</option>
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>

        <button type="button" onClick={onClearFilters}>
          Limpiar filtros
        </button>
      </div>
    </section>
  );
}

export default TaskFilters;
