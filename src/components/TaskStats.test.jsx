import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TaskStats from "./TaskStats";

describe("TaskStats", () => {
  it("should render task statistics", () => {
    const tasks = [
      { id: "1", completed: true, priority: "HIGH" },
      { id: "2", completed: false, priority: "HIGH" },
      { id: "3", completed: false, priority: "LOW" }
    ];

    render(<TaskStats tasks={tasks} />);

    expect(screen.getByText("Total")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("Completadas")).toBeInTheDocument();
    expect(screen.getByText("Pendientes")).toBeInTheDocument();
    expect(screen.getByText("Avance")).toBeInTheDocument();
    expect(screen.getByText("33%")).toBeInTheDocument();
  });
});
