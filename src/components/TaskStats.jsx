function TaskStats({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityTasks = tasks.filter((task) => task.priority === "HIGH").length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <section className="stats-grid" aria-label="Estadísticas de tareas">
      <article className="stat-card">
        <span>Total</span>
        <strong>{totalTasks}</strong>
      </article>

      <article className="stat-card">
        <span>Completadas</span>
        <strong>{completedTasks}</strong>
      </article>

      <article className="stat-card">
        <span>Pendientes</span>
        <strong>{pendingTasks}</strong>
      </article>

      <article className="stat-card">
        <span>Prioridad alta</span>
        <strong>{highPriorityTasks}</strong>
      </article>

      <article className="stat-card">
        <span>Avance</span>
        <strong>{progress}%</strong>
      </article>
    </section>
  );
}

export default TaskStats;
