import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import { createBlogpost, getBlogpost, updateBlogpost } from "../../api/blogpostsAPI";

const emptyBlogpost = {
    titel: "",
    inhoud: "",
};

export default function BlogpostFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, loading: authLoading } = useAuth();
    const isEditing = Boolean(id);
    const canEdit = user?.roles.some(role => role === "Editor" || role === "Admin");
    const accessCode = user ? 403 : 401;
    const accessTitle = user ? "Toegang geweigerd" : "Niet ingelogd";
    const accessMessage = user
        ? "403 Forbidden: Je bent ingelogd, maar je hebt de rol Editor of Admin nodig om blogposts te beheren."
        : "401 Unauthorized: Je bent niet ingelogd. Log in om blogposts te beheren.";
    const [blogpost, setBlogpost] = useState(emptyBlogpost);
    const [loading, setLoading] = useState(isEditing);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isEditing) {
            return;
        }

        let cancelled = false;
        getBlogpost(id)
            .then(data => {
                if (!cancelled) {
                    setBlogpost({
                        titel: data.titel,
                        inhoud: data.inhoud,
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
        setBlogpost(current => ({ ...current, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            if (isEditing) {
                await updateBlogpost(id, blogpost);
                navigate(`/blogposts/${id}`);
            } else {
                const created = await createBlogpost(blogpost);
                navigate(`/blogposts/${created.id}`);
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
        return <p className="loading-message">Blogpost laden...</p>;
    }

    return (
        <main className="page">
            <Link className="back-link" to={isEditing ? `/blogposts/${id}` : "/blogposts"}>
                {isEditing ? "Terug naar blogpost" : "Terug naar blogposts"}
            </Link>
            <p className="subtitle">Blogposts</p>
            <h1>{isEditing ? "Blogpost wijzigen" : "Blogpost aanmaken"}</h1>
            <p className="muted">Vul de titel en inhoud van de blogpost in.</p>
            <form className="form" onSubmit={handleSubmit}>
                <div className="field">
                    <label htmlFor="blogpost-title">Titel</label>
                    <input
                        id="blogpost-title"
                        name="titel"
                        value={blogpost.titel}
                        onChange={updateField}
                        required
                    />
                </div>
                <div className="field">
                    <label htmlFor="blogpost-content">Inhoud</label>
                    <textarea
                        id="blogpost-content"
                        name="inhoud"
                        value={blogpost.inhoud}
                        onChange={updateField}
                        rows={12}
                        required
                    />
                </div>
                {error && <p className="error-message" role="alert">{error}</p>}
                <button className="button button-primary" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Opslaan..." : isEditing ? "Wijzigingen opslaan" : "Blogpost aanmaken"}
                </button>
            </form>
        </main>
    );
}
