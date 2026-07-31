import { createContext, useContext, useEffect, useState } from "react";
import authService from "../services/authServices";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authMode, setAuthMode] = useState("login");


    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await authService.getProfile();
            setUser(response.data);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        const response = await authService.register(userData);
        return response;
    };

    const login = async (userData) => {
        const response = await authService.login(userData);
        setUser(response.data);
        return response;
    };

    const openLogin = () => {
        setAuthMode("login");
        setIsAuthModalOpen(true);
    };

    const openRegister = () => {
        setAuthMode("register");
        setIsAuthModalOpen(true);
    };

    const closeAuthModal = () => {
        setIsAuthModalOpen(false);
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
        closeAuthModal();
    };

    return (
       <AuthContext.Provider
            value={{
                user,
                loading,

                register,
                login,
                logout,
                checkAuth,

                isAuthModalOpen,
                authMode,

                openLogin,
                openRegister,
                closeAuthModal,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);