import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteProject, getProject } from "../../api/projectsAPI";
import { useAuth } from "../../AuthContext";

export default function ProjectDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const canEdit = user?.roles.some(role => role === "Editor" || role === "Admin") ?? false;
    const [result, setResult] = useState(null);
    const [deleteError, setDeleteError] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    async function handleDelete(project) {
        if (!window.confirm(`Weet je zeker dat je "${project.titel}" wilt verwijderen?`)) {
            return;
        }

        setIsDeleting(true);
        setDeleteError("");

        try {
            await deleteProject(project.id);
            navigate("/projects");
        } catch (requestError) {
            setDeleteError(requestError.message);
            setIsDeleting(false);
        }
    }

    useEffect(() => {
        let cancelled = false;

        getProject(id)
            .then(data => {
                if (!cancelled) {
                    setResult({ id, project: data, error: "" });
                }
            })
            .catch(error => {
                if (!cancelled) {
                    setResult({ id, project: null, error: error.message });
                }
            });

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (!result || result.id !== id) {
        return <p>Project laden...</p>;
    }

    if (result.error) {
        return (
            <main>
                <p role="alert">{result.error}</p>
                <Link to="/projects">Terug naar projecten</Link>
            </main>
        );
    }

    const project = result.project;
    if (!project) {
        return (
            <main>
                <p role="alert">Project niet gevonden.</p>
                <Link to="/projects">Terug naar projecten</Link>
            </main>
        );
    }

    return (
        <main className="page">
            <Link className="back-link" to="/projects">← Terug naar projecten</Link>
            <article className="detail-card">
                <span className="tag">{project.categorie}</span>
                <h1>{project.titel}</h1>
                <p>{project.beschrijving}</p>
                <dl className="detail-facts">
                    <dt>ID</dt>
                    <dd>{project.id}</dd>
                    <dt>Datum</dt>
                    <dd>
                        <time dateTime={project.datum}>
                            {new Date(project.datum).toLocaleDateString("nl-NL")}
                        </time>
                    </dd>
                </dl>
                {project.gitHubUrl && (
                    <p><a href={project.gitHubUrl} target="_blank" rel="noreferrer">Bekijk op GitHub</a></p>
                )}
                {deleteError && <p className="error-message" role="alert">{deleteError}</p>}
                {canEdit && (
                    <div className="card-actions">
                        <Link to={`/projects/${project.id}/edit`}>Wijzigen</Link>
                        <button
                            className="button-danger"
                            type="button"
                            onClick={() => handleDelete(project)}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "Verwijderen..." : "Verwijderen"}
                        </button>
                    </div>
                )}
            </article>
        </main>
    );
}