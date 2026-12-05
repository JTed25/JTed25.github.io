export async function getProjects() {
    const response = await fetch("/api/projects");

    if (!response.ok) {
        throw new Error("Kan projecten niet ophalen");
    }

    return response.json();
}

export async function getProject(id) {
    const response = await fetch(`/api/projects/${id}`);

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error(`Project met ID ${id} niet gevonden`);
        }

        throw new Error(`Kan project met ID ${id} niet ophalen`);
    }

    return response.json();
}