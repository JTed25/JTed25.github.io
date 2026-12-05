import { useState } from "react";
import { Link } from "react-router-dom";
import { login as loginRequest } from "../api/authAPI";
import { useAuth } from "../AuthContext";

export default function LoginPage() {
    const { refreshUser } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true);
        setError("");
        setSuccess(false);

        try {
            await loginRequest({ email, wachtwoord: password });
            const user = await refreshUser();
            if (!user) {
                throw new Error("Inloggen lukte, maar de sessie is niet gevonden.");
            }

            setSuccess(true);
            setPassword("");
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="page">
            <div className="auth-card">
                <p className="subtitle">Account</p>
                <h1>Inloggen</h1>
                <form className="form" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="login-email">E-mailadres</label>
                        <input
                            id="login-email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={event => setEmail(event.target.value)}
                            required
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="login-password">Wachtwoord</label>
                        <input
                            id="login-password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={event => setPassword(event.target.value)}
                            required
                        />
                    </div>
                    {error && <p className="error-message" role="alert">{error}</p>}
                    {success && <p className="success-message" role="status">Je bent succesvol ingelogd.</p>}
                    <button className="button button-primary" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Inloggen..." : "Inloggen"}
                    </button>
                </form>
                <p className="muted">
                    Nog geen account? <Link to="/register">Registreren</Link>
                </p>
            </div>
        </main>
    );
}