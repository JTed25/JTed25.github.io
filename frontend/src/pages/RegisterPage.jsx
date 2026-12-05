import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../api/authAPI";

export default function RegisterPage() {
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
            await register({ email, wachtwoord: password });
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
                <h1>Registreren</h1>
                <p className="muted">Je nieuwe account krijgt de rol Gast.</p>
                <form className="form" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="register-email">E-mailadres</label>
                        <input
                            id="register-email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={event => setEmail(event.target.value)}
                            required
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="register-password">Wachtwoord</label>
                        <input
                            id="register-password"
                            type="password"
                            autoComplete="new-password"
                            value={password}
                            onChange={event => setPassword(event.target.value)}
                            required
                        />
                    </div>
                    {error && <p className="error-message" role="alert">{error}</p>}
                    {success && (
                        <p className="success-message" role="status">
                            Gastaccount aangemaakt. <Link to="/login">Log nu in</Link>.
                        </p>
                    )}
                    <button className="button button-primary" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Account aanmaken..." : "Registreren"}
                    </button>
                </form>
                <p className="muted">
                    Heb je al een account? <Link to="/login">Inloggen</Link>
                </p>
            </div>
        </main>
    );
}