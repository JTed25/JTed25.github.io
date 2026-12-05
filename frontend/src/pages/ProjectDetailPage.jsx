import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject } from "../api/projectsAPI";

export default function ProjectDetailPage() {
    const { id } = useParams();
    const [result, setResult] = useState(null);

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
        <main>
            <Link to="/projects">Terug naar projecten</Link>
            <h1>{project.titel}</h1>
            <p>{project.beschrijving}</p>
            <dl>
                <dt>ID</dt>
                <dd>{project.id}</dd>
                <dt>Categorie</dt>
                <dd>{project.categorie}</dd>
                <dt>Datum</dt>
                <dd>
                    <time dateTime={project.datum}>
                        {new Date(project.datum).toLocaleDateString("nl-NL")}
                    </time>
                </dd>
            </dl>
            {project.gitHubUrl && (
                <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
                    Bekijk op GitHub
                </a>
            )}
        </main>
    );
}