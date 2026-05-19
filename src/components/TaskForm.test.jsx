import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TaskForm from "./TaskForm";

describe("TaskForm", () => {
  it("should show validation errors when form is empty", async () => {
    const user = userEvent.setup();
    render(<TaskForm onCreateTask={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Crear tarea" }));

    expect(screen.getByText("El título es obligatorio.")).toBeInTheDocument();
    expect(screen.getByText("El curso es obligatorio.")).toBeInTheDocument();
    expect(screen.getByText("La fecha límite es obligatoria.")).toBeInTheDocument();
  });

  it("should submit a valid task", async () => {
    const user = userEvent.setup();
    const onCreateTask = vi.fn();
    render(<TaskForm onCreateTask={onCreateTask} />);

    await user.type(screen.getByLabelText("Título"), "Resolver laboratorio");
    await user.type(screen.getByLabelText("Curso"), "Programación Web");
    await user.type(screen.getByLabelText("Descripción"), "Implementar componentes en React");
    await user.type(screen.getByLabelText("Fecha límite"), "2026-12-31");
    await user.click(screen.getByRole("button", { name: "Crear tarea" }));

    expect(onCreateTask).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Resolver laboratorio",
        course: "Programación Web",
        priority: "MEDIUM"
      })
    );
  });
});
