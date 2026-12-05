import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteBlogpost, getBlogposts } from "../api/blogpostsAPI";
import { useAuth } from "../AuthContext";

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
        <main>
            <h1>Blogposts</h1>
            {canEdit && <p><Link to="/blogposts/new">Nieuwe blogpost</Link></p>}
            {loading && <p>Blogposts laden...</p>}
            {error && <p role="alert">Blogposts laden mislukt: {error}</p>}
            {!loading && !error && blogposts.length === 0 && (
                <p>Geen blogposts gevonden.</p>
            )}
            {!loading && !error && blogposts.length > 0 && (
                <ul>
                    {blogposts.map(blogpost => (
                        <li key={blogpost.id}>
                            <Link to={`/blogposts/${blogpost.id}`}>
                                {blogpost.titel}
                            </Link>
                            {" — "}
                            <time dateTime={blogpost.publicatiedatum}>
                                {new Date(blogpost.publicatiedatum).toLocaleDateString("nl-NL")}
                            </time>
                            {canEdit && <>{" | "}<Link to={`/blogposts/${blogpost.id}/edit`}>Wijzigen</Link></>}
                            {canEdit && <>{" | "}<button
                                type="button"
                                onClick={() => handleDelete(blogpost)}
                                disabled={deletingId === blogpost.id}
                            >
                                {deletingId === blogpost.id ? "Verwijderen..." : "Verwijderen"}
                            </button></>}
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}