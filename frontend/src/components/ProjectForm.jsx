export default function ProjectForm({
    project,
    onChange,
    onSubmit,
    isSubmitting,
    isEditing,
    error
}) {
    return (
        <form className="form" onSubmit={onSubmit}>
            <div className="field">
                <label htmlFor="project-title">Titel</label>
                <input
                    id="project-title"
                    name="titel"
                    value={project.titel}
                    onChange={onChange}
                    required
                />
            </div>

            <div className="field">
                <label htmlFor="project-description">Beschrijving</label>
                <textarea
                    id="project-description"
                    name="beschrijving"
                    value={project.beschrijving}
                    onChange={onChange}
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
                    onChange={onChange}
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
                    onChange={onChange}
                    required
                />
            </div>

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            <button
                className="button button-primary"
                type="submit"
                disabled={isSubmitting}
            >
                {isSubmitting
                    ? "Opslaan..."
                    : isEditing
                        ? "Wijzigingen opslaan"
                        : "Project aanmaken"}
            </button>
        </form>
    );
}