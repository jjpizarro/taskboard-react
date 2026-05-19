import { useContext } from "react";
import { Link, useParams } from "react-router";
import { TaskContext } from "../context/TaskContext";

const priorityLabels = {
  HIGH: "Alta",
  MEDIUM: "Media",
  LOW: "Baja"
};

function TaskDetailPage() {
  const { taskId } = useParams();
  const { state } = useContext(TaskContext);

  const task = state.tasks.find((item) => item.id === taskId);

  if (!task) {
    return (
      <section className="empty-state">
        <h2>Tarea no encontrada</h2>
        <p>La tarea solicitada no existe o fue eliminada.</p>
        <Link className="primary-link" to="/tasks">
          Volver a tareas
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-card">
      <p className="eyebrow">Detalle de tarea</p>
      <h2>{task.title}</h2>
      <p>{task.description}</p>

      <dl className="detail-list">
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
        <div>
          <dt>Estado</dt>
          <dd>{task.completed ? "Completada" : "Pendiente"}</dd>
        </div>
      </dl>

      <Link className="primary-link" to="/tasks">
        Volver al tablero
      </Link>
    </section>
  );
}

export default TaskDetailPage;
