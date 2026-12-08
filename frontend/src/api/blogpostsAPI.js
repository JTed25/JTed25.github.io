import { apiRequest } from "./apiClient";

export async function getBlogposts() {
    return apiRequest("/api/blogposts", {
        errorMessage: "Kan blogposts niet ophalen.",
    });
}

export async function getBlogpost(id) {
    return apiRequest(`/api/blogposts/${id}`, {
        errorMessage: status => status === 404
            ? `Blogpost met ID ${id} niet gevonden.`
            : `Kan blogpost met ID ${id} niet ophalen.`,
    });
}

export async function createBlogpost(blogpost) {
    return apiRequest("/api/blogposts", {
        method: "POST",
        body: blogpost,
        errorMessage: status => getBlogpostRequestError(status, "Blogpost aanmaken mislukt."),
    });
}

export async function updateBlogpost(id, blogpost) {
    return apiRequest(`/api/blogposts/${id}`, {
        method: "PUT",
        body: blogpost,
        errorMessage: status => getBlogpostRequestError(status, "Blogpost wijzigen mislukt."),
    });
}

export async function deleteBlogpost(id) {
    return apiRequest(`/api/blogposts/${id}`, {
        method: "DELETE",
        errorMessage: status => getBlogpostRequestError(status, "Blogpost verwijderen mislukt."),
    });
}

function getBlogpostRequestError(status, fallback) {
    if (status === 401) {
        return "401 Unauthorized: Je moet ingelogd zijn om blogposts te beheren.";
    }

    if (status === 403) {
        return "403 Forbidden: Je hebt de rol Editor of Admin nodig om blogposts te beheren.";
    }

    if (status === 404) {
        return "Blogpost niet gevonden.";
    }

    return fallback;
}
