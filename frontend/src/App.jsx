import { useState } from 'react';
import { Link, NavLink, Routes, Route } from 'react-router-dom';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import BlogpostsPage from './pages/BlogpostsPage';
import BlogpostDetailPage from './pages/BlogpostDetailPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ProjectFormPage from './pages/ProjectFormPage';
import BlogpostFormPage from './pages/BlogpostFormPage';
import { useAuth } from './AuthContext';

const currentYear = new Date().getFullYear();

function Home() {
  return (
    <main className="page home-page">
      <p className="subtitle">Portfolio</p>
      <h1>Hallo, ik ben Juan.</h1>
      <p>Hier vind je mijn projecten en blogposts.</p>
      <div className="home-actions">
        <Link className="button button-primary" to="/projects">Bekijk projecten</Link>
        <Link className="button" to="/blogposts">Lees blogposts</Link>
      </div>
    </main>
  );
}

function AppHeader() {
  const { user, loading, error, signOut } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    await signOut();
    setIsLoggingOut(false);
  }

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Hoofdnavigatie">
        <Link className="brand" to="/">Portfolio</Link>
        <div className="nav-links">
          <NavLink to="/projects" className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
            Projecten
          </NavLink>
          <NavLink to="/blogposts" className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
            Blog
          </NavLink>
        </div>
        <div className="nav-actions">
          {loading ? (
            <span>Sessie controleren...</span>
          ) : user ? (
            <>
              <span className="user-label">{user.email} ({user.roles.join(", ")})</span>
              <button className="button" type="button" onClick={handleLogout} disabled={isLoggingOut}>
                {isLoggingOut ? "Uitloggen..." : "Uitloggen"}
              </button>
            </>
          ) : (
            <>
              <NavLink className="nav-link" to="/login">Inloggen</NavLink>
              <NavLink className="button button-primary" to="/register">Registreren</NavLink>
            </>
          )}
        </div>
      </nav>
      {error && <p className="page-error" role="alert">{error}</p>}
    </header>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <AppHeader />
      <div className="route-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/new" element={<ProjectFormPage />} />
          <Route path="/projects/:id/edit" element={<ProjectFormPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/blogposts" element={<BlogpostsPage />} />
          <Route path="/blogposts/new" element={<BlogpostFormPage />} />
          <Route path="/blogposts/:id/edit" element={<BlogpostFormPage />} />
          <Route path="/blogposts/:id" element={<BlogpostDetailPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>
      <footer className="site-footer">
        <span>© {currentYear} Portfolio - Azure update 2</span>
      </footer>
    </div>
  )
}
