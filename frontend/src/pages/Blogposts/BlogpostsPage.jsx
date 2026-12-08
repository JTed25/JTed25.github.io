import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteBlogpost, getBlogposts } from "../../api/blogpostsAPI";
import { useAuth } from "../../AuthContext";

export default function BlogpostsPage() {
    const { user } = useAuth();
    const canEdit = user?.roles.some(role => role === "Editor" || role === "Admin");
    const [blogposts, setBlogposts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    async function handleDelete(blogpost) {
        if (!window.confirm(`Weet je zeker dat je "${blogpost.titel}" wilt verwijderen?`)) {
            return;
        }

        setDeletingId(blogpost.id);
        setError("");

        try {
            await deleteBlogpost(blogpost.id);
            setBlogposts(current => current.filter(item => item.id !== blogpost.id));
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setDeletingId(null);
        }
    }

    useEffect(() => {
        getBlogposts()
            .then(setBlogposts)
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main className="page">
            <header className="page-heading">
                <div>
                    <p className="subtitle">Journal</p>
                    <h1>Blogposts</h1>
                </div>
                {canEdit && (
                    <Link className="button button-primary" to="/blogposts/new">Nieuwe blogpost</Link>
                )}
            </header>
            {loading && <p>Blogposts laden...</p>}
            {error && <p className="error-message" role="alert">{error}</p>}
            {!loading && !error && blogposts.length === 0 && (
                <p>Er zijn nog geen blogposts.</p>
            )}
            {!loading && !error && blogposts.length > 0 && (
                <ul className="card-list">
                    {blogposts.map(blogpost => (
                        <li className="card" key={blogpost.id}>
                            <time className="tag" dateTime={blogpost.publicatiedatum}>
                                {new Date(blogpost.publicatiedatum).toLocaleDateString("nl-NL")}
                            </time>
                            <h2><Link to={`/blogposts/${blogpost.id}`}>{blogpost.titel}</Link></h2>
                            <p>
                                {blogpost.inhoud.length > 150
                                    ? `${blogpost.inhoud.slice(0, 150)}…`
                                    : blogpost.inhoud}
                            </p>
                            <div className="card-actions">
                                <Link to={`/blogposts/${blogpost.id}`}>Lezen</Link>
                                {canEdit && <Link to={`/blogposts/${blogpost.id}/edit`}>Wijzigen</Link>}
                                {canEdit && (
                                    <button
                                        className="button-danger"
                                        type="button"
                                        onClick={() => handleDelete(blogpost)}
                                        disabled={deletingId === blogpost.id}
                                    >
                                        {deletingId === blogpost.id ? "Verwijderen..." : "Verwijderen"}
                                    </button>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}