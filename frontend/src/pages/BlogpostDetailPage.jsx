import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBlogpost } from "../api/blogpostsAPI";

export default function BlogpostDetailPage() {
    const { id } = useParams();
    const [result, setResult] = useState(null);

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
        <main>
            <Link to="/blogposts">Terug naar blogposts</Link>
            <article>
                <h1>{blogpost.titel}</h1>
                <p>
                    <time dateTime={blogpost.publicatiedatum}>
                        {new Date(blogpost.publicatiedatum).toLocaleDateString("nl-NL")}
                    </time>
                </p>
                <p>ID: {blogpost.id}</p>
                <div style={{ whiteSpace: "pre-wrap" }}>{blogpost.inhoud}</div>
            </article>
        </main>
    );
}