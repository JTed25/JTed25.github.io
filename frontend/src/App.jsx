import { Link, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import WhoAmIPage from './pages/WhoAmIPage';
import ProjectsPage from './pages/Projects/ProjectsPage';
import ProjectDetailPage from './pages/Projects/ProjectDetailPage';
import BlogpostsPage from './pages/Blogposts/BlogpostsPage';
import BlogpostDetailPage from './pages/Blogposts/BlogpostDetailPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ProjectFormPage from './pages/Projects/ProjectFormPage';
import BlogpostFormPage from './pages/Blogposts/BlogpostFormPage';
import AppHeader from './components/AppHeader';

const currentYear = new Date().getFullYear();

export default function App() {
  return (
    <div className="app-shell">
      <AppHeader />
      <div className="route-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/whoami" element={<WhoAmIPage />} />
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
          <Route path="*" element={<main className="page"><h1>Pagina niet gevonden</h1><Link to="/">Terug naar home</Link></main>} />
        </Routes>
      </div>
      <footer className="site-footer">
        <span>© {currentYear} Juan Tedjaatmadja</span>
      </footer>
    </div>
  )
}