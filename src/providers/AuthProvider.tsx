
import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import axios from "axios";

export type AuthUser = {
    id?: string;
    _id?: string;
    name?: string;
    email?: string;
    role?: string;
};

export type LoginCredentials = {
    email: string;
    password: string;
    [key: string]: unknown;
};

export type AuthContextValue = {
    user: AuthUser | null;
    loading: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    logOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

const axiosPublic = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api/v1`,
    headers: {
        'ngrok-skip-browser-warning': 'true'
    }
});

// Add a request interceptor
axiosPublic.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("accessToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

const AuthProvider = ({ children }: PropsWithChildren) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadUser = async () => {
        try {
            const res = await axiosPublic.get("/auth/me");

            setUser(res.data.data);
        } catch (err) {
            // If /auth/me is not available, try to restore user from localStorage
            try {
                const stored = localStorage.getItem("user");
                if (stored) setUser(JSON.parse(stored));
                else setUser(null);
            } catch {
                setUser(null);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUser();
    }, []);

    const login = async (credentials: LoginCredentials) => {
        setLoading(true);
        try {
            const res = await axiosPublic.post("/auth/login", credentials);

            const accessToken = res.data?.data?.accessToken;
            const responseUser = res.data?.data?.user;

            if (accessToken) {
                localStorage.setItem("accessToken", accessToken);
            }

            // Try to fetch /auth/me to get freshest profile, but fall back to returned user from login response
            let loggedInUser = responseUser || null;
            try {
                const meRes = await axiosPublic.get("/auth/me");
                loggedInUser = meRes.data?.data || loggedInUser;
            } catch (err) {
                // ignore, we'll use responseUser if present
            }

            if (!loggedInUser) {
                localStorage.removeItem("accessToken");
                throw new Error("Unable to retrieve user profile after login.");
            }

            // Normalize role and accept admin / superadmin variants
            const role = String(loggedInUser?.role || "").toLowerCase();
            const allowed = ["admin", "superadmin", "super_admin", "super-admin", "super_admin"];
            if (!allowed.includes(role)) {
                localStorage.removeItem("accessToken");
                setUser(null);
                throw new Error("Access denied. Only administrators can log in to this dashboard.");
            }

            // Persist user for fallback
            try {
                localStorage.setItem("user", JSON.stringify(loggedInUser));
            } catch {}

            setUser(loggedInUser);
        } finally {
            setLoading(false);
        }
    };


    const logOut = async () => {
        setLoading(true);
        try {
            await axiosPublic.post("/auth/logout");
        } catch (error) {
            console.error(error);
        } finally {
            localStorage.removeItem("accessToken");
            setUser(null);
            setLoading(false);
        }
    };

    const authInfo = {
        user,
        loading,
        login,
        logOut,
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;