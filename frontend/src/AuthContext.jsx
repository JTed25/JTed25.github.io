import { createContext, useContext } from "react";

export const AuthContext = createContext(undefined);

export function useAuth() {
    const auth = useContext(AuthContext);
    if (!auth) {
        throw new Error("useAuth moet binnen AuthProvider worden gebruikt.");
    }

    return auth;
}
