import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ghibliFilmsUrl = "https://ghibliapi.vercel.app/films";

export default function HomePage() {
    const [film, setFilm] = useState(null);
    const [error, setError] = useState("");
    const [refresh, setRefresh] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function loadFilm() {
            setFilm(null);
            setError("");

            try {
                const response = await fetch(ghibliFilmsUrl, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error("De Studio Ghibli-film kon niet worden opgehaald.");
                }

                const films = await response.json();
                if (films.length === 0) {
                    throw new Error("Er zijn geen Studio Ghibli-films beschikbaar.");
                }

                setFilm(films[Math.floor(Math.random() * films.length)]);
            } catch (requestError) {
                if (!controller.signal.aborted) {
                    setError(requestError.message);
                }
            }
        }

        loadFilm();
        return () => controller.abort();
    }, [refresh]);

    return (
        <main className="page home-page">
            <p className="subtitle">Juan&apos;s persoonlijke website</p>
            <h1>Welkom</h1>
            <p>
                Welkom op mijn persoonlijke website! Hier kun je meer over mij te weten komen,
                mijn projecten bekijken en mijn blog lezen.
            </p>
            <div className="home-actions">
                <Link className="button button-primary" to="/projects">Bekijk projecten</Link>
                <Link className="button" to="/blogposts">Lees mijn blog</Link>
                <Link className="button" to="/whoami">Wie ben ik?</Link>
            </div>

            <section className="ghibli-section" aria-labelledby="ghibli-heading">
                <div className="page-heading">
                    <div>
                        <p className="subtitle">Een willekeurige aanbeveling</p>
                        <h2 id="ghibli-heading">Studio Ghibli-film</h2>
                    </div>
                    <button
                        className="button"
                        type="button"
                        onClick={() => setRefresh(count => count + 1)}
                    >
                        Nieuwe film
                    </button>
                </div>
                {error && <p className="error-message" role="alert">{error}</p>}
                {!film && !error && <p role="status">Film laden...</p>}
                {film && (
                    <article className="ghibli-card">
                        {film.image && (
                            <img className="ghibli-image" src={film.image} alt={film.title} />
                        )}
                        <div>
                            <h3>{film.title}</h3>
                            <p className="muted">Regisseur: {film.director}</p>
                            <p className="muted">Uitgebracht: {film.release_date}</p>
                            <p>{film.description}</p>
                        </div>
                    </article>
                )}
            </section>
        </main>
    );
}
