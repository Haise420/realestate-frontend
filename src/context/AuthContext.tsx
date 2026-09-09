import { createContext, useContext, useEffect, useState } from "react";
import { getMe, logout as authLogout } from "../api/auth";

type AuthContextType = {
    isAuthenticated: boolean;
    loading: boolean;
    logout: () => void;
    refreshAuth: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    const refreshAuth = async () => {
        try {
            await getMe();

            setIsAuthenticated(true);
        } catch {
            authLogout();
            setIsAuthenticated(false);
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        authLogout();
        setIsAuthenticated(false);
    };

    useEffect(() => {
        refreshAuth();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                loading,
                logout,
                refreshAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);

    if (!ctx) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return ctx;
}