import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api/projectsAPI";

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getProjects()
            .then(setProjects)
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <h1>Projecten</h1>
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
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}