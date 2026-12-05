async function postAuth(path, data, fallbackMessage) {
    const response = await fetch(path, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
    });

    const responseBody = await response.text();

    if (!response.ok) {
        let message = responseBody || fallbackMessage;

        if (responseBody && response.headers.get("content-type")?.includes("application/json")) {
            const details = JSON.parse(responseBody);

            if (Array.isArray(details)) {
                message = details
                    .map(error => error.description)
                    .filter(Boolean)
                    .join(" ") || fallbackMessage;
            } else if (typeof details === "string") {
                message = details;
            } else if (details && typeof details === "object") {
                message = details.detail || details.title || message;
            }
        }

        throw new Error(message);
    }

    return responseBody;
}

export function register(registerData) {
    return postAuth(
        "/api/auth/register",
        registerData,
        "Registreren is niet gelukt.",
    );
}

export function login(loginData) {
    return postAuth(
        "/api/auth/login",
        loginData,
        "Inloggen is niet gelukt. Controleer je e-mailadres en wachtwoord.",
    );
}

export async function getCurrentUser() {
    const response = await fetch("/api/auth/me", {
        credentials: "include",
    });

    if (response.status === 401) {
        return null;
    }

    if (!response.ok) {
        throw new Error("Kan de inlogstatus niet controleren.");
    }

    return response.json();
}

export async function logout() {
    const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Uitloggen is niet gelukt.");
    }
}