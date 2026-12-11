import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteBlogpost, getBlogpost } from "../../api/blogpostsAPI";
import { useAuth } from "../../AuthContext";

export default function BlogpostDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const canEdit = user?.roles.some(role => role === "Editor" || role === "Admin") ?? false;
    const [result, setResult] = useState(null);
    const [deleteError, setDeleteError] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    async function handleDelete(blogpost) {
        if (!window.confirm(`Weet je zeker dat je "${blogpost.titel}" wilt verwijderen?`)) {
            return;
        }

        setIsDeleting(true);
        setDeleteError("");

        try {
            await deleteBlogpost(blogpost.id);
            navigate("/blogposts");
        } catch (requestError) {
            setDeleteError(requestError.message);
            setIsDeleting(false);
        }
    }

    useEffect(() => {
        let cancelled = false;

        getBlogpost(id)
            .then(blogpost => {
                if (!cancelled) {
                    setResult({ id, blogpost, error: "" });
                }
            })
            .catch(error => {
                if (!cancelled) {
                    setResult({ id, blogpost: null, error: error.message });
                }
            });

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (!result || result.id !== id) {
        return <p>Blogpost laden...</p>;
    }

    if (result.error) {
        return (
            <main>
                <p role="alert">{result.error}</p>
                <Link to="/blogposts">Terug naar blogposts</Link>
            </main>
        );
    }

    const blogpost = result.blogpost;
    if (!blogpost) {
        return (
            <main>
                <p role="alert">Blogpost niet gevonden.</p>
                <Link to="/blogposts">Terug naar blogposts</Link>
            </main>
        );
    }

    return (
        <main className="page">
            <Link className="back-link" to="/blogposts">← Terug naar blogposts</Link>
            <article className="detail-card">
                <time className="tag" dateTime={blogpost.publicatiedatum}>
                    {new Date(blogpost.publicatiedatum).toLocaleDateString("nl-NL")}
                </time>
                <h1>{blogpost.titel}</h1>
                <p className="article-body">{blogpost.inhoud}</p>
                <p className="muted">Blogpost-ID: {blogpost.id}</p>
                {deleteError && <p className="error-message" role="alert">{deleteError}</p>}
                {canEdit && (
                    <div className="card-actions">
                        <Link to={`/blogposts/${blogpost.id}/edit`}>Wijzigen</Link>
                        <button
                            className="button-danger"
                            type="button"
                            onClick={() => handleDelete(blogpost)}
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