import { Link } from "react-router-dom";

export default function BlogpostCard({
    blogpost,
    canEdit,
    deletingId,
    onDelete
}) {
    return (
        <li className="card">
            <time
                className="tag"
                dateTime={blogpost.publicatiedatum}
            >
                {new Date(blogpost.publicatiedatum)
                    .toLocaleDateString("nl-NL")}
            </time>

            <h2>
                <Link to={`/blogposts/${blogpost.id}`}>
                    {blogpost.titel}
                </Link>
            </h2>

            <p>
                {blogpost.inhoud.length > 150
                    ? `${blogpost.inhoud.slice(0, 150)}…`
                    : blogpost.inhoud}
            </p>

            <div className="card-actions">
                <Link to={`/blogposts/${blogpost.id}`}>
                    Lezen
                </Link>

                {canEdit && (
                    <Link to={`/blogposts/${blogpost.id}/edit`}>
                        Wijzigen
                    </Link>
                )}

                {canEdit && (
                    <button
                        className="button-danger"
                        type="button"
                        onClick={() => onDelete(blogpost)}
                        disabled={deletingId === blogpost.id}
                    >
                        {deletingId === blogpost.id
                            ? "Verwijderen..."
                            : "Verwijderen"}
                    </button>
                )}
            </div>
        </li>
    );
}