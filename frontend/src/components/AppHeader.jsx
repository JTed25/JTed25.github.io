import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function AppHeader() {
  const { user, loading, error, signOut } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);

    try {
      await signOut();
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Hoofdnavigatie">
        <Link className="brand" to="/">
          Juan&apos;s portfolio
        </Link>

        <div className="nav-links">
          <NavLink
            to="/whoami"
            className={({ isActive }) =>
              `nav-link${isActive ? " is-active" : ""}`
            }
          >
            Wie ben ik
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `nav-link${isActive ? " is-active" : ""}`
            }
          >
            Projecten
          </NavLink>

          <NavLink
            to="/blogposts"
            className={({ isActive }) =>
              `nav-link${isActive ? " is-active" : ""}`
            }
          >
            Blog
          </NavLink>
        </div>

        <div className="nav-actions">
          {loading ? (
            <span>Sessie controleren...</span>
          ) : user ? (
            <>
              <span className="user-label">
                {user.email} ({user.roles.join(", ")})
              </span>

              <button
                className="button"
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? "Uitloggen..." : "Uitloggen"}
              </button>
            </>
          ) : (
            <>
              <NavLink className="nav-link" to="/login">
                Inloggen
              </NavLink>

              <NavLink
                className="button button-primary"
                to="/register"
              >
                Registreren
              </NavLink>
            </>
          )}
        </div>
      </nav>

      {error && (
        <p className="page-error" role="alert">
          {error}
        </p>
      )}
    </header>
  );
}