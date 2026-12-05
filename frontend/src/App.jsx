import { Routes, Route } from 'react-router-dom';
import ProjectsPage from './pages/ProjectsPage';

function Home() {
  return <h1>Home</h1>;
}

function Projects() {
  return <h1>Projects</h1>;
}

function Blogposts() {
  return <h1>Blogposts</h1>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/blogposts" element={<Blogposts />} />
    </Routes>
  )
}
