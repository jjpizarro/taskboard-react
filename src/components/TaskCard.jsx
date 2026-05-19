import { Link } from "react-router";

const priorityLabels = {
  HIGH: "Alta",
  MEDIUM: "Media",
  LOW: "Baja"
};

function TaskCard({ task, onToggleStatus, onDelete, onPriorityChange }) {
  const statusText = task.completed ? "Completada" : "Pendiente";

  return (
    <article className={`task-card priority-${task.priority.toLowerCase()}`}>
      <div className="task-card-header">
        <div>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>

        <span className={task.completed ? "badge success" : "badge warning"}>
          {statusText}
        </span>
      </div>

      <dl className="task-details">
        <div>
          <dt>Curso</dt>
          <dd>{task.course}</dd>
        </div>
        <div>
          <dt>Prioridad</dt>
          <dd>{priorityLabels[task.priority]}</dd>
        </div>
        <div>
          <dt>Fecha límite</dt>
          <dd>{task.dueDate}</dd>
        </div>
      </dl>

      <div className="task-actions">
        <button type="button" onClick={() => onToggleStatus(task.id)}>
          {task.completed ? "Marcar pendiente" : "Completar"}
        </button>

        <select
          aria-label={`Cambiar prioridad de ${task.title}`}
          value={task.priority}
          onChange={(event) => onPriorityChange(task.id, event.target.value)}
        >
          <option value="HIGH">Alta</option>
          <option value="MEDIUM">Media</option>
          <option value="LOW">Baja</option>
        </select>

        <Link className="secondary-link" to={`/tasks/${task.id}`}>
          Ver detalle
        </Link>

        <button className="danger" type="button" onClick={() => onDelete(task.id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
