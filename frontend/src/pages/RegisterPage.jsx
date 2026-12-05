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
        <main>
            <h1>Account aanmaken</h1>
            <form onSubmit={handleSubmit}>
                <div>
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
                <div>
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
                {error && <p role="alert">{error}</p>}
                {success && (
                    <p role="status">
                        Gastaccount aangemaakt. <Link to="/login">Log nu in</Link>.
                    </p>
                )}
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Account aanmaken..." : "Registreren"}
                </button>
            </form>
            <p>
                Heb je al een account? <Link to="/login">Inloggen</Link>
            </p>
        </main>
    );
}