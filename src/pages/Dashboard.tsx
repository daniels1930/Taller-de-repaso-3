import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import data from "../data.json";
import type { Project } from "../types/Project";

type ProjectStatus = Project["status"] | "Todos";

function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [statusFilter, setStatusFilter] = useState<ProjectStatus>("Todos");

  useEffect(() => {
    // Simula la carga asíncrona de una API externa.
    const timer = window.setTimeout(() => {
      setProjects(data as Project[]);
    }, 250);

    return () => window.clearTimeout(timer);
  }, []);

  const filteredProjects = useMemo(() => {
    if (statusFilter === "Todos") {
      return projects;
    }
    return projects.filter((project) => project.status === statusFilter);
  }, [projects, statusFilter]);

  return (
    <main className="page">
      <section className="header">
        <h1>GreenPoint</h1>
        <p className="subtitle">Dashboard de energia solar</p>
      </section>

      <section className="toolbar">
        <label htmlFor="status-filter">Filtrar por estado</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value as ProjectStatus)}
        >
          <option value="Todos">Todos</option>
          <option value="Activo">Activo</option>
          <option value="Mantenimiento">Mantenimiento</option>
          <option value="Pendiente">Pendiente</option>
        </select>
      </section>

      <section className="project-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <h2>{project.name}</h2>
            <p>
              <strong>Ubicacion:</strong> {project.location}
            </p>
            <p>
              <strong>Capacidad:</strong> {project.capacity} kWh
            </p>
            <p>
              <strong>Estado:</strong> {project.status}
            </p>
            <Link to={`/proyecto/${project.id}`} className="detail-link">
              Ver detalle tecnico
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Dashboard;
