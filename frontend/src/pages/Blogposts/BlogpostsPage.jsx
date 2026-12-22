import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteBlogpost, getBlogposts } from "../../api/blogpostsAPI";
import { useAuth } from "../../AuthContext";
import BlogpostCard from "../../components/BlogpostCard";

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
                        <BlogpostCard
                        key={blogpost.id}
                        blogpost={blogpost}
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