import { useState } from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import BlogpostsPage from './pages/BlogpostsPage';
import BlogpostDetailPage from './pages/BlogpostDetailPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ProjectFormPage from './pages/ProjectFormPage';
import BlogpostFormPage from './pages/BlogpostFormPage';
import { useAuth } from './AuthContext';

function Home() {
  return <h1>Home</h1>;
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
    <header>
      <nav aria-label="Hoofdnavigatie">
        <Link to="/">Home</Link>{" | "}
        <Link to="/projects">Projecten</Link>{" | "}
        <Link to="/blogposts">Blogposts</Link>
        {" | "}
        {loading ? (
          <span>Sessie controleren...</span>
        ) : user ? (
          <>
            <span>
              {user.email} ({user.roles.join(", ")})
            </span>{" "}
            <button type="button" onClick={handleLogout} disabled={isLoggingOut}>
              {isLoggingOut ? "Uitloggen..." : "Uitloggen"}
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Inloggen</Link>{" | "}
            <Link to="/register">Registreren</Link>
          </>
        )}
      </nav>
      {error && <p role="alert">{error}</p>}
    </header>
  );
}

export default function App() {
  return (
    <>
      <AppHeader />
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
    </>
  )
}
