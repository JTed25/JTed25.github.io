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

export async function createProject(project) {
    const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(project),
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(getProjectRequestError(response, "Project aanmaken mislukt"));
    }

    return response.json();
}

export async function updateProject(id, project) {
    const response = await fetch(`/api/projects/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(project),
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(getProjectRequestError(response, "Project wijzigen mislukt"));
    }
}

export async function deleteProject(id) {
    const response = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(getProjectRequestError(response, "Project verwijderen mislukt"));
    }
}

function getProjectRequestError(response, fallback) {
    if (response.status === 401) {
        return "401 Unauthorized: Je moet ingelogd zijn om projecten te beheren.";
    }

    if (response.status === 403) {
        return "403 Forbidden: Je hebt de rol Editor of Admin nodig om projecten te beheren.";
    }

    if (response.status === 404) {
        return "Project niet gevonden.";
    }

    return fallback;
}