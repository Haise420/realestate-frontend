
import { createContext, useContext, useEffect, useState } from "react";
import { getMe, logout as authLogout } from "../api/auth";
import type { User } from "../types/user";

type AuthContextType = {
    isAuthenticated: boolean;
    loading: boolean;
    user: User | null;
    logout: () => void;
    refreshAuth: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<User | null>(null);

    const refreshAuth = async () => {
        try {
            const response = await getMe();

            setUser(response.data);
            setIsAuthenticated(true);
        } catch {
            authLogout();
            setUser(null);
            setIsAuthenticated(false);
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        authLogout();
        setUser(null);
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
                user,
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
