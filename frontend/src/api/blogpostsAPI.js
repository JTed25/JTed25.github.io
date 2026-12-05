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
