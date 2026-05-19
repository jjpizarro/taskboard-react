import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TaskFilters from "./TaskFilters";

describe("TaskFilters", () => {
  it("should call callback when user types search text", async () => {
    const user = userEvent.setup();
    const onSearchTextChange = vi.fn();

    render(
      <TaskFilters
        searchText=""
        statusFilter="ALL"
        priorityFilter="ALL"
        courseFilter="ALL"
        courses={["Programación Web"]}
        onSearchTextChange={onSearchTextChange}
        onStatusFilterChange={vi.fn()}
        onPriorityFilterChange={vi.fn()}
        onCourseFilterChange={vi.fn()}
        onClearFilters={vi.fn()}
      />
    );

    await user.type(screen.getByPlaceholderText("Buscar por título o descripción"), "React");

    expect(onSearchTextChange).toHaveBeenCalled();
  });
});
