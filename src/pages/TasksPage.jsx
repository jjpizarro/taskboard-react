import { useContext, useState } from "react";
import TaskFilters from "../components/TaskFilters";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskStats from "../components/TaskStats";
import { TaskContext } from "../context/TaskContext";
import { initialTasks } from "../data/initialTasks";
import { taskActions } from "../reducers/taskReducer";

function TasksPage() {
  const { state, dispatch } = useContext(TaskContext);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [courseFilter, setCourseFilter] = useState("ALL");

  const tasks = state.tasks;

  const courses = Array.from(new Set(tasks.map((task) => task.course))).sort();

  const filteredTasks = tasks.filter((task) => {
    const text = searchText.trim().toLowerCase();

    const matchesText =
      text.length === 0 ||
      task.title.toLowerCase().includes(text) ||
      task.description.toLowerCase().includes(text);

    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "COMPLETED" && task.completed) ||
      (statusFilter === "PENDING" && !task.completed);

    const matchesPriority = priorityFilter === "ALL" || task.priority === priorityFilter;
    const matchesCourse = courseFilter === "ALL" || task.course === courseFilter;

    return matchesText && matchesStatus && matchesPriority && matchesCourse;
  });

  function createTask(newTask) {
    dispatch({
      type: taskActions.ADD_TASK,
      payload: newTask
    });
  }

  function toggleTaskStatus(taskId) {
    dispatch({
      type: taskActions.TOGGLE_TASK_STATUS,
      payload: { taskId }
    });
  }

  function deleteTask(taskId) {
    dispatch({
      type: taskActions.DELETE_TASK,
      payload: { taskId }
    });
  }

  function updateTaskPriority(taskId, priority) {
    dispatch({
      type: taskActions.UPDATE_TASK_PRIORITY,
      payload: { taskId, priority }
    });
  }

  function clearCompletedTasks() {
    dispatch({ type: taskActions.CLEAR_COMPLETED_TASKS });
  }

  function restoreInitialTasks() {
    dispatch({
      type: taskActions.RESTORE_INITIAL_TASKS,
      payload: { tasks: initialTasks }
    });
  }

  function clearFilters() {
    setSearchText("");
    setStatusFilter("ALL");
    setPriorityFilter("ALL");
    setCourseFilter("ALL");
  }

  return (
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Tablero</p>
          <h2>Tareas académicas</h2>
          <p>
            Administra entregas, talleres, lecturas y evaluaciones del semestre.
          </p>
        </div>

        <div className="heading-actions">
          <button type="button" onClick={clearCompletedTasks}>
            Eliminar completadas
          </button>
          <button type="button" onClick={restoreInitialTasks}>
            Restaurar iniciales
          </button>
        </div>
      </div>

      <TaskStats tasks={tasks} />
      <TaskForm onCreateTask={createTask} />
      <TaskFilters
        searchText={searchText}
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        courseFilter={courseFilter}
        courses={courses}
        onSearchTextChange={setSearchText}
        onStatusFilterChange={setStatusFilter}
        onPriorityFilterChange={setPriorityFilter}
        onCourseFilterChange={setCourseFilter}
        onClearFilters={clearFilters}
      />
      <TaskList
        tasks={filteredTasks}
        onToggleStatus={toggleTaskStatus}
        onDelete={deleteTask}
        onPriorityChange={updateTaskPriority}
      />
    </section>
  );
}

export default TasksPage;
