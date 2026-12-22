import { Link } from "react-router-dom";

export default function ProjectCard({
    project,
    canEdit,
    deletingId,
    onDelete
}) {
    return (
        <li className="card" key={project.id}>
            <span className="tag">{project.categorie}</span>

            <h2>
                <Link to={`/projects/${project.id}`}>
                    {project.titel}
                </Link>
            </h2>

            <p>{project.beschrijving}</p>

            <div className="card-actions">
                <Link to={`/projects/${project.id}`}>
                    Bekijken
                </Link>

                {canEdit && (
                    <Link to={`/projects/${project.id}/edit`}>
                        Wijzigen
                    </Link>
                )}

                {canEdit && (
                    <button
                        className="button-danger"
                        type="button"
                        onClick={() => onDelete(project)}
                        disabled={deletingId === project.id}
                    >
                        {deletingId === project.id
                            ? "Verwijderen..."
                            : "Verwijderen"}
                    </button>
                )}
            </div>
        </li>
    );
}