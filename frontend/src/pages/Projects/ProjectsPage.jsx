import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProject, getProjects } from "../../api/projectsAPI";
import { useAuth } from "../../AuthContext";
import ProjectCard from "../../components/ProjectCard";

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
        <main className="page">
            <header className="page-heading">
                <div>
                    <p className="subtitle">Portfolio</p>
                    <h1>Projecten</h1>
                </div>
                {canEdit && (
                    <Link className="button button-primary" to="/projects/new">Nieuw project</Link>
                )}
            </header>
            {loading && <p>Projecten laden...</p>}

            {error && <p className="error-message" role="alert">{error}</p>}

            {!loading && !error && projects.length === 0 && (
                <p>Er zijn nog geen projecten.</p>
            )}

            {!loading && !error && projects.length > 0 && (
                <ul className="card-list">
                    {projects.map(project => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            canEdit={canEdit}
                            deletingId={deletingId}
                            onDelete={handleDelete}
                        />
                    ))}
                </ul>
            )}
        </main>
    );
}