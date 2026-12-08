import { ApiError, apiRequest } from "./apiClient";

export function register(registerData) {
    return apiRequest(
        "/api/auth/register",
        {
            method: "POST",
            body: registerData,
            errorMessage: "Registreren is niet gelukt.",
        },
    );
}

export function login(loginData) {
    return apiRequest(
        "/api/auth/login",
        {
            method: "POST",
            body: loginData,
            errorMessage: "Inloggen is niet gelukt. Controleer je e-mailadres en wachtwoord.",
        },
    );
}

export async function getCurrentUser() {
    try {
        return await apiRequest("/api/auth/me", {
            errorMessage: "Kan de inlogstatus niet controleren.",
        });
    } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
            return null;
        }
        throw error;
    }
}

export async function logout() {
    await apiRequest("/api/auth/logout", {
        method: "POST",
        errorMessage: "Uitloggen is niet gelukt.",
    });
}