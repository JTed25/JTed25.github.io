import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBlogposts } from "../api/blogpostsAPI";

export default function BlogpostsPage() {
    const [blogposts, setBlogposts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getBlogposts()
            .then(setBlogposts)
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main>
            <h1>Blogposts</h1>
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
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}