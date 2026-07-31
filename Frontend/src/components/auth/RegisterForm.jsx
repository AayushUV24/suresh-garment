import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import PasswordInput from "./PasswordInput";
import { useAuth } from "../../contexts/AuthContext";

const RegisterForm = ({ onSwitch }) => {
    const { register} = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));

        setErrors((prev) => ({
            ...prev,
            [e.target.name]: "",
            general: "",
        }));
    };

    const validate = () => {
        const newErrors = {};
        
        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.fullName.trim()) {
            newErrors.fullName = "Full name is required.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Enter a valid email address.";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required.";
        } else if (formData.password.length < 6) {
            newErrors.password =
                "Password must be at least 6 characters.";
        }

        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword =
                "Confirm password is required.";
        } else if (
            formData.password !== formData.confirmPassword
        ) {
            newErrors.confirmPassword =
                "Passwords do not match.";
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        const validationErrors = validate();

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        try {
            setLoading(true);

            await register({
                fullName: formData.fullName.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
                confirmPassword: formData.confirmPassword,
            });

            if (onSwitch) {
                onSwitch();
                return;
            }
            navigate("/login", {
                state: {
                    success:
                        "Account created successfully. Please login.",
                },
            });
        } catch (error) {
            setErrors({
                general:
                    error.response?.data?.message ||
                    "Registration failed.",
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
                    Full Name
                </label>

                <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full rounded-lg border px-4 py-3 outline-none ${
                        errors.fullName
                            ? "border-red-500"
                            : "border-gray-300 focus:border-orange-500"
                    }`}
                />

                {errors.fullName && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.fullName}
                    </p>
                )}
            </div>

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
                    className={`w-full rounded-lg border px-4 py-3 outline-none ${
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

            <PasswordInput
                id="confirmPassword"
                label="Confirm Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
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
                className="w-full rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60"
            >
                {loading
                    ? "Creating Account..."
                    : "Create Account"}
            </button>

            <p className="text-center text-sm text-gray-600">
                Already have an account?{" "}
                {onSwitch ? (
                    <button
                        type="button"
                        onClick={onSwitch}
                        className="font-semibold text-[#FF6B00] hover:underline"
                    >
                        Login
                    </button>
                ) : (
                    <Link
                        to="/login"
                        className="font-semibold text-[#FF6B00] hover:underline"
                    >
                        Login
                    </Link>
                )}
            </p>
        </form>
    );
};

export default RegisterForm;