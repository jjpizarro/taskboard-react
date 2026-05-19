import { createContext, useEffect, useReducer } from "react";
import { initialTasks } from "../data/initialTasks";
import { taskReducer } from "../reducers/taskReducer";

const STORAGE_KEY = "taskboard_simple_tasks";

export const TaskContext = createContext(null);

function loadInitialState() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (storedTasks) {
      return {
        tasks: JSON.parse(storedTasks)
      };
    }
  } catch (error) {
    console.warn("No fue posible cargar tareas desde localStorage", error);
  }

  return {
    tasks: initialTasks
  };
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
  }, [state.tasks]);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
