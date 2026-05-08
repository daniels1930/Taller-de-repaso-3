import { Link, useParams } from "react-router-dom";
import data from "../data.json";
import type { Project } from "../types/Project";

function ProjectDetail() {
  const { id } = useParams();
  const projectId = Number(id);
  const project = (data as Project[]).find((item) => item.id === projectId);

  if (!project) {
    return (
      <main className="page">
        <section className="detail-card">
          <h1>Proyecto no encontrado</h1>
          <p>El ID solicitado no existe dentro de los datos cargados.</p>
          <Link to="/" className="detail-link">
            Volver al dashboard
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="detail-card">
        <h1>{project.name}</h1>
        <p>
          <strong>Ubicacion:</strong> {project.location}
        </p>
        <p>
          <strong>Capacidad de generacion:</strong> {project.capacity} kWh
        </p>
        <p>
          <strong>Estado actual:</strong> {project.status}
        </p>
        <p>
          <strong>Descripcion tecnica:</strong> {project.description}
        </p>
        <Link to="/" className="detail-link">
          Volver al dashboard
        </Link>
      </section>
    </main>
  );
}

export default ProjectDetail;
