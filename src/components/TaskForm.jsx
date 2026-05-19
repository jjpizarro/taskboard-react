import { useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  course: "",
  priority: "MEDIUM",
  dueDate: ""
};

function TaskForm({ onCreateTask }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  function validateForm() {
    const validationErrors = {};
    const today = new Date().toISOString().slice(0, 10);

    if (!form.title.trim()) {
      validationErrors.title = "El título es obligatorio.";
    }

    if (form.description.trim().length < 10) {
      validationErrors.description = "La descripción debe tener mínimo 10 caracteres.";
    }

    if (!form.course.trim()) {
      validationErrors.course = "El curso es obligatorio.";
    }

    if (!form.dueDate) {
      validationErrors.dueDate = "La fecha límite es obligatoria.";
    } else if (form.dueDate < today) {
      validationErrors.dueDate = "La fecha límite no puede ser anterior a hoy.";
    }

    return validationErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onCreateTask({
      title: form.title.trim(),
      description: form.description.trim(),
      course: form.course.trim(),
      priority: form.priority,
      dueDate: form.dueDate
    });

    setForm(emptyForm);
    setErrors({});
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h2>Nueva tarea académica</h2>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="title">Título</label>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="Ej: Resolver taller de React"
          />
          {errors.title && <small className="error">{errors.title}</small>}
        </div>

        <div className="form-field">
          <label htmlFor="course">Curso</label>
          <input
            id="course"
            name="course"
            type="text"
            value={form.course}
            onChange={handleChange}
            placeholder="Ej: Programación Web"
          />
          {errors.course && <small className="error">{errors.course}</small>}
        </div>

        <div className="form-field full-width">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe qué debe realizar el estudiante"
          />
          {errors.description && <small className="error">{errors.description}</small>}
        </div>

        <div className="form-field">
          <label htmlFor="priority">Prioridad</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="HIGH">Alta</option>
            <option value="MEDIUM">Media</option>
            <option value="LOW">Baja</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="dueDate">Fecha límite</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
          />
          {errors.dueDate && <small className="error">{errors.dueDate}</small>}
        </div>
      </div>

      <button type="submit">Crear tarea</button>
    </form>
  );
}

export default TaskForm;
