export async function getProjects() {
    const response = await fetch ("/api/projects");

    if (!response.ok) {
        throw new Error("Kan projecten niet ophalen");
    }

    return response.json();
}