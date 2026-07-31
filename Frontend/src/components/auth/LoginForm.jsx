import { useState } from "react";
import { Link } from "react-router-dom";
import PasswordInput from "./PasswordInput";
import { useAuth } from "../../contexts/AuthContext";

const LoginForm = ({ onSwitch }) => {
    const { login,closeAuthModal } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setErrors((prev) => ({
            ...prev,
            [e.target.name]: "",
            general: "",
        }));
    };

    const validate = () => {
        const newErrors = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Enter a valid email address.";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required.";
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            setLoading(true);

            await login({
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
            });
            closeAuthModal();

            // Later:
            // Close modal / Redirect
        } catch (error) {
            setErrors({
                general:
                    error.response?.data?.message ||
                    "Login failed.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >
            <div>
                <label className="mb-2 block text-sm font-medium">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`w-full rounded-lg border px-4 py-3 outline-none
                    ${
                        errors.email
                            ? "border-red-500"
                            : "border-gray-300 focus:border-orange-500"
                    }`}
                />

                {errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.email}
                    </p>
                )}
            </div>

            <PasswordInput
                id="password"
                label="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                required
            />

            {errors.general && (
                <p className="text-center text-red-500">
                    {errors.general}
                </p>
            )}

            <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-center text-sm">
                Don't have an account?{" "}
                {onSwitch ? (
                    <button
                        type="button"
                        onClick={onSwitch}
                        className="font-semibold text-orange-600"
                    >
                        Register
                    </button>
                ) : (
                    <Link
                        to="/register"
                        className="font-semibold text-orange-600"
                    >
                        Register
                    </Link>
                )}
            </p>
        </form>
    );
};

export default LoginForm;