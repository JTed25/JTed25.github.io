function getErrorDetails(responseText) {
    if (!responseText) {
        return "";
    }

    try {
        const details = JSON.parse(responseText);

        if (Array.isArray(details)) {
            return details
                .map(error => error.description)
                .filter(Boolean)
                .join(" ");
        }

        if (typeof details === "string") {
            return details;
        }

        if (details && typeof details === "object") {
            return details.detail || details.title || "";
        }
    } catch (error) {
        if (!(error instanceof SyntaxError)) {
            throw error;
        }
    }

    return responseText;
}

export class ApiError extends Error {
    constructor(status, message) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

export async function apiRequest(path, {
    method = "GET",
    body,
    errorMessage = "De API-aanvraag is niet gelukt.",
} = {}) {
    const response = await fetch(path, {
        method,
        credentials: "include",
        headers: body === undefined ? undefined : {
            "Content-Type": "application/json",
        },
        body: body === undefined ? undefined : JSON.stringify(body),
    });

    const responseText = await response.text();

    if (!response.ok) {
        const fallback = typeof errorMessage === "function"
            ? errorMessage(response.status)
            : errorMessage;
        throw new ApiError(response.status, getErrorDetails(responseText) || fallback);
    }

    return responseText ? JSON.parse(responseText) : undefined;
}
