import { useEffect } from "react";
import { X } from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import AuthCard from "./AuthCard";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const AuthModal = () => {
    const {
        isAuthModalOpen,
        authMode,
        closeAuthModal,
        openLogin,
        openRegister,
    } = useAuth();

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === "Escape") {
                closeAuthModal();
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, [closeAuthModal]);

    if (!isAuthModalOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] bg-white/20 backdrop-blur-md flex items-center justify-center px-4"
            onClick={closeAuthModal}
        >
            <div
                className="relative w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={closeAuthModal}
                    className="absolute right-4 top-4 z-10 rounded-full p-2 hover:bg-gray-100 transition"
                >
                    <X size={20} />
                </button>

                <AuthCard
                    title={
                        authMode === "login"
                            ? "Welcome Back 👋"
                            : "Create Account"
                    }
                    subtitle={
                        authMode === "login"
                            ? "Continue shopping with Suresh Garments"
                            : "Join the Suresh Garments family"
                    }
                >
                    {authMode === "login" ? (
                        <LoginForm onSwitch={openRegister} />
                    ) : (
                        <RegisterForm onSwitch={openLogin} />
                    )}
                </AuthCard>
            </div>
        </div>
    );
};

export default AuthModal;