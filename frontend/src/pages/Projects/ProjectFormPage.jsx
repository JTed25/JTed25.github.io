import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import { createProject, getProject, updateProject } from "../../api/projectsAPI";

const emptyProject = {
    titel: "",
    beschrijving: "",
    categorie: "",
    gitHubUrl: "",
};

export default function ProjectFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, loading: authLoading } = useAuth();
    const isEditing = Boolean(id);
    const canEdit = user?.roles.some(role => role === "Editor" || role === "Admin");
    const accessCode = user ? 403 : 401;
    const accessTitle = user ? "Toegang geweigerd" : "Niet ingelogd";
    const accessMessage = user
        ? "403 Forbidden: Je bent ingelogd, maar je hebt de rol Editor of Admin nodig om projecten te beheren."
        : "401 Unauthorized: Je bent niet ingelogd. Log in om projecten te beheren.";
    const [project, setProject] = useState(emptyProject);
    const [loading, setLoading] = useState(isEditing);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isEditing) {
            return;
        }

        let cancelled = false;
        getProject(id)
            .then(data => {
                if (!cancelled) {
                    setProject({
                        titel: data.titel,
                        beschrijving: data.beschrijving,
                        categorie: data.categorie,
                        gitHubUrl: data.gitHubUrl,
                    });
                }
            })
            .catch(requestError => {
                if (!cancelled) {
                    setError(requestError.message);
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [id, isEditing]);

    function updateField(event) {
        const { name, value } = event.target;
        setProject(current => ({ ...current, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            if (isEditing) {
                await updateProject(id, project);
                navigate(`/projects/${id}`);
            } else {
                const created = await createProject(project);
                navigate(`/projects/${created.id}`);
            }
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    if (authLoading) {
        return <p>Sessie controleren...</p>;
    }

    if (!canEdit) {
        return (
            <main className="page">
                <h1>{accessCode} - {accessTitle}</h1>
                <p role="alert">{accessMessage}</p>
                {!user && <Link to="/login">Inloggen</Link>}
            </main>
        );
    }

    if (loading) {
        return <p className="loading-message">Project laden...</p>;
    }

    return (
        <main className="page">
            <Link className="back-link" to={isEditing ? `/projects/${id}` : "/projects"}>
                {isEditing ? "Terug naar project" : "Terug naar projecten"}
            </Link>
            <p className="subtitle">Projecten</p>
            <h1>{isEditing ? "Project wijzigen" : "Project aanmaken"}</h1>
            <p className="muted">Vul de gegevens van het project in.</p>
            <form className="form" onSubmit={handleSubmit}>
                <div className="field">
                    <label htmlFor="project-title">Titel</label>
                    <input
                        id="project-title"
                        name="titel"
                        value={project.titel}
                        onChange={updateField}
                        required
                    />
                </div>
                <div className="field">
                    <label htmlFor="project-description">Beschrijving</label>
                    <textarea
                        id="project-description"
                        name="beschrijving"
                        value={project.beschrijving}
                        onChange={updateField}
                        rows={6}
                        required
                    />
                </div>
                <div className="field">
                    <label htmlFor="project-category">Categorie</label>
                    <input
                        id="project-category"
                        name="categorie"
                        value={project.categorie}
                        onChange={updateField}
                        required
                    />
                </div>
                <div className="field">
                    <label htmlFor="project-github">GitHub-URL</label>
                    <input
                        id="project-github"
                        name="gitHubUrl"
                        type="url"
                        value={project.gitHubUrl}
                        onChange={updateField}
                        required
                    />
                </div>
                {error && <p className="error-message" role="alert">{error}</p>}
                <button className="button button-primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Opslaan..." : isEditing ? "Wijzigingen opslaan" : "Project aanmaken"}
                </button>
            </form>
        </main>
    );
}
