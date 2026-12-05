export async function getBlogposts() {
    const response = await fetch("/api/blogposts");

    if (!response.ok) {
        throw new Error("Kan blogposts niet ophalen");
    }

    return response.json();
}

export async function getBlogpost(id) {
    const response = await fetch(`/api/blogposts/${id}`);

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error(`Blogpost met ID ${id} niet gevonden`);
        }

        throw new Error(`Kan blogpost met ID ${id} niet ophalen`);
    }

    return response.json();
}

export async function createBlogpost(blogpost) {
    const response = await fetch("/api/blogposts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(blogpost),
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(getBlogpostRequestError(response, "Blogpost aanmaken mislukt"));
    }

    return response.json();
}

export async function updateBlogpost(id, blogpost) {
    const response = await fetch(`/api/blogposts/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(blogpost),
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(getBlogpostRequestError(response, "Blogpost wijzigen mislukt"));
    }
}

export async function deleteBlogpost(id) {
    const response = await fetch(`/api/blogposts/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(getBlogpostRequestError(response, "Blogpost verwijderen mislukt"));
    }
}

function getBlogpostRequestError(response, fallback) {
    if (response.status === 401) {
        return "401 Unauthorized: Je moet ingelogd zijn om blogposts te beheren.";
    }

    if (response.status === 403) {
        return "403 Forbidden: Je hebt de rol Editor of Admin nodig om blogposts te beheren.";
    }

    if (response.status === 404) {
        return "Blogpost niet gevonden.";
    }

    return fallback;
}
