export default function BlogpostForm({
    blogpost,
    onChange,
    onSubmit,
    isSubmitting,
    isEditing,
    error
}) {
    return (
        <form className="form" onSubmit={onSubmit}>
            <div className="field">
                <label htmlFor="blogpost-title">Titel</label>
                <input
                    id="blogpost-title"
                    name="titel"
                    value={blogpost.titel}
                    onChange={onChange}
                    required
                />
            </div>

            <div className="field">
                <label htmlFor="blogpost-content">Inhoud</label>
                <textarea
                    id="blogpost-content"
                    name="inhoud"
                    value={blogpost.inhoud}
                    onChange={onChange}
                    rows={12}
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
                        : "Blogpost aanmaken"}
            </button>
        </form>
    );
}