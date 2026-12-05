import { useEffect, useState } from "react";

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5016/api/projects")
        .then(response => response.json())
        .then(data => {
            console.log(data);
            setProjects(data);
        })
        .catch(error => {
            console.error(error);
        });
    }, []);

    console.log(projects);

    return (
        <div>
            <h1>Projecten</h1>
            <p>Aantal projecten: {projects.length}</p>

            <pre>
                {JSON.stringify(projects, null, 2)}
            </pre>
        </div>
    );
}