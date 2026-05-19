export const taskActions = {
  ADD_TASK: "ADD_TASK",
  DELETE_TASK: "DELETE_TASK",
  TOGGLE_TASK_STATUS: "TOGGLE_TASK_STATUS",
  UPDATE_TASK_PRIORITY: "UPDATE_TASK_PRIORITY",
  CLEAR_COMPLETED_TASKS: "CLEAR_COMPLETED_TASKS",
  RESTORE_INITIAL_TASKS: "RESTORE_INITIAL_TASKS"
};

export function taskReducer(state, action) {
  switch (action.type) {
    case taskActions.ADD_TASK:
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: crypto.randomUUID(),
            ...action.payload,
            completed: false
          }
        ]
      };

    case taskActions.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.taskId)
      };

    case taskActions.TOGGLE_TASK_STATUS:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.taskId
            ? { ...task, completed: !task.completed }
            : task
        )
      };

    case taskActions.UPDATE_TASK_PRIORITY:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.taskId
            ? { ...task, priority: action.payload.priority }
            : task
        )
      };

    case taskActions.CLEAR_COMPLETED_TASKS:
      return {
        ...state,
        tasks: state.tasks.filter((task) => !task.completed)
      };

    case taskActions.RESTORE_INITIAL_TASKS:
      return {
        ...state,
        tasks: action.payload.tasks
      };

    default:
      return state;
  }
}
