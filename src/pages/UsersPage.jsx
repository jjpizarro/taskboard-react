import { useEffect, useState } from "react";
import { findAllUsers } from "../services/userService";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadUsers() {
      try {
        const data = await findAllUsers();

        if (isMounted) {
          setUsers(data);
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(error.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <p className="empty-state">Cargando usuarios académicos...</p>;
  }

  if (errorMessage) {
    return <p className="empty-state">{errorMessage}</p>;
  }

  return (
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow">API externa</p>
          <h2>Usuarios académicos</h2>
          <p>Datos consultados con fetch desde un servicio separado.</p>
        </div>
      </div>

      <div className="card-grid">
        {users.map((user) => (
          <article className="info-card" key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.company?.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default UsersPage;
