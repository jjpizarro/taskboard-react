import TaskCard from "./TaskCard";

function TaskList({ tasks, onToggleStatus, onDelete, onPriorityChange }) {
  if (tasks.length === 0) {
    return (
      <section className="empty-state">
        <h2>No hay tareas para mostrar</h2>
        <p>Crea una nueva tarea o ajusta los filtros de búsqueda.</p>
      </section>
    );
  }

  return (
    <section className="task-list" aria-label="Lista de tareas académicas">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
          onPriorityChange={onPriorityChange}
        />
      ))}
    </section>
  );
}

export default TaskList;
