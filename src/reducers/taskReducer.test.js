import { describe, expect, it } from "vitest";
import { taskActions, taskReducer } from "./taskReducer";

const baseState = {
  tasks: [
    {
      id: "task-1",
      title: "Estudiar React",
      description: "Repasar componentes y props",
      course: "Programación Web",
      priority: "HIGH",
      completed: false,
      dueDate: "2026-05-20"
    },
    {
      id: "task-2",
      title: "Crear proyecto con Vite",
      description: "Configurar proyecto base",
      course: "Frontend I",
      priority: "MEDIUM",
      completed: true,
      dueDate: "2026-05-21"
    }
  ]
};

describe("taskReducer", () => {
  it("should toggle task status", () => {
    const result = taskReducer(baseState, {
      type: taskActions.TOGGLE_TASK_STATUS,
      payload: { taskId: "task-1" }
    });

    expect(result.tasks[0].completed).toBe(true);
  });

  it("should delete a task", () => {
    const result = taskReducer(baseState, {
      type: taskActions.DELETE_TASK,
      payload: { taskId: "task-2" }
    });

    expect(result.tasks).toHaveLength(1);
    expect(result.tasks[0].id).toBe("task-1");
  });

  it("should update task priority", () => {
    const result = taskReducer(baseState, {
      type: taskActions.UPDATE_TASK_PRIORITY,
      payload: { taskId: "task-1", priority: "LOW" }
    });

    expect(result.tasks[0].priority).toBe("LOW");
  });
});
