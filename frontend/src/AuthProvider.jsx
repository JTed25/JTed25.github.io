import { useCallback, useEffect, useRef, useState } from "react";
import { getCurrentUser, logout } from "./api/authAPI";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const requestVersion = useRef(0);

    useEffect(() => {
        const version = ++requestVersion.current;

        getCurrentUser()
            .then(currentUser => {
                if (version === requestVersion.current) {
                    setUser(currentUser);
                    setError("");
                }
            })
            .catch(requestError => {
                if (version === requestVersion.current) {
                    setError(requestError.message);
                }
            })
            .finally(() => {
                if (version === requestVersion.current) {
                    setLoading(false);
                }
            });

        return () => {
            requestVersion.current += 1;
        };
    }, []);

    const refreshUser = useCallback(async () => {
        const version = ++requestVersion.current;
        setLoading(true);

        try {
            const currentUser = await getCurrentUser();
            if (version === requestVersion.current) {
                setUser(currentUser);
                setError("");
            }
            return currentUser;
        } catch (requestError) {
            if (version === requestVersion.current) {
                setError(requestError.message);
            }
            throw requestError;
        } finally {
            if (version === requestVersion.current) {
                setLoading(false);
            }
        }
    }, []);

    const signOut = useCallback(async () => {
        const version = ++requestVersion.current;
        setLoading(true);

        try {
            await logout();
            if (version === requestVersion.current) {
                setUser(null);
                setError("");
            }
        } catch (requestError) {
            if (version === requestVersion.current) {
                setError(requestError.message);
            }
        } finally {
            if (version === requestVersion.current) {
                setLoading(false);
            }
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, error, refreshUser, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}
