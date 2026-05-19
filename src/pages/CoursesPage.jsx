import { courses } from "../data/courses";

function CoursesPage() {
  return (
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Cursos</p>
          <h2>Cursos asociados</h2>
          <p>Estos cursos se usan como referencia académica para clasificar tareas.</p>
        </div>
      </div>

      <div className="card-grid">
        {courses.map((course) => (
          <article className="info-card" key={course.id}>
            <h3>{course.name}</h3>
            <p>{course.description}</p>
            <p>
              <strong>Docente:</strong> {course.teacher}
            </p>
            <p>
              <strong>Semestre:</strong> {course.semester}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CoursesPage;
