import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProject, getProjects } from "../api/projectsAPI";
import { useAuth } from "../AuthContext";

export default function ProjectsPage() {
    const { user } = useAuth();
    const canEdit = user?.roles.some(role => role === "Editor" || role === "Admin");
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    async function handleDelete(project) {
        if (!window.confirm(`Weet je zeker dat je "${project.titel}" wilt verwijderen?`)) {
            return;
        }

        setDeletingId(project.id);
        setError("");

        try {
            await deleteProject(project.id);
            setProjects(current => current.filter(item => item.id !== project.id));
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setDeletingId(null);
        }
    }

    useEffect(() => {
        getProjects()
            .then(setProjects)
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <h1>Projecten</h1>
            {canEdit && <p><Link to="/projects/new">Nieuw project</Link></p>}
            {loading && <p>Projecten laden...</p>}

            {error && <p role="alert">Projecten laden mislukt: {error}</p>}

            {!loading && !error && projects.length === 0 && (
                <p>Geen projecten gevonden.</p>
            )}

            {!loading && !error && projects.length > 0 && (
                <ul>
                    {projects.map(project => (
                        <li key={project.id}>
                            <Link to={`/projects/${project.id}`}>
                                {project.titel}
                            </Link>
                            {canEdit && <>{" | "}<Link to={`/projects/${project.id}/edit`}>Wijzigen</Link></>}
                            {canEdit && <>{" | "}<button
                                type="button"
                                onClick={() => handleDelete(project)}
                                disabled={deletingId === project.id}
                            >
                                {deletingId === project.id ? "Verwijderen..." : "Verwijderen"}
                            </button></>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}