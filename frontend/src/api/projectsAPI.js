import { apiRequest } from "./apiClient";

export async function getProjects() {
    return apiRequest("/api/projects", {
        errorMessage: "Kan projecten niet ophalen.",
    });
}

export async function getProject(id) {
    return apiRequest(`/api/projects/${id}`, {
        errorMessage: status => status === 404
            ? `Project met ID ${id} niet gevonden.`
            : `Kan project met ID ${id} niet ophalen.`,
    });
}

export async function createProject(project) {
    return apiRequest("/api/projects", {
        method: "POST",
        body: project,
        errorMessage: status => getProjectRequestError(status, "Project aanmaken mislukt."),
    });
}

export async function updateProject(id, project) {
    return apiRequest(`/api/projects/${id}`, {
        method: "PUT",
        body: project,
        errorMessage: status => getProjectRequestError(status, "Project wijzigen mislukt."),
    });
}

export async function deleteProject(id) {
    return apiRequest(`/api/projects/${id}`, {
        method: "DELETE",
        errorMessage: status => getProjectRequestError(status, "Project verwijderen mislukt."),
    });
}

function getProjectRequestError(status, fallback) {
    if (status === 401) {
        return "401 Unauthorized: Je moet ingelogd zijn om projecten te beheren.";
    }

    if (status === 403) {
        return "403 Forbidden: Je hebt de rol Editor of Admin nodig om projecten te beheren.";
    }

    if (status === 404) {
        return "Project niet gevonden.";
    }

    return fallback;
}