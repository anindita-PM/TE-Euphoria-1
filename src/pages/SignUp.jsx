import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { addUser } from "../utils/Storage";
import { validateEmail } from "../utils/Validation";

const SignUp = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        const newErrors = {};
        if (!name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!validateEmail(email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        setError("");
        setSuccess("");

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        try {
            addUser({
                name: name.trim(),
                email: email.trim().toLowerCase(),
                password: password,
                role: "User",
                status: "Active",
                lastLogin: null
            });

            setError("");
            setSuccess("Account created successfully!");

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {
            console.error("Signup error:", error);
            setError(
                "Something went wrong. Please try again."
            );
            setSuccess("");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 px-4 py-8">

            <div className="w-full max-w-md bg-white p-5 sm:p-8 rounded-2xl shadow-2xl">

                <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                    Create Account
                </h1>

                <p className="text-gray-500 text-center mb-8">
                    Sign up to get started
                </p>

                <form className="space-y-5" onSubmit={handleSubmit} noValidate>

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Enter Your Full Name
                        </label>

                        <input
                            className={`w-full px-4 py-3 border rounded-lg outline-none ${
                                errors.name
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            type="text"
                            placeholder="Enter Your Name"
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                setErrors({
                                    ...errors,
                                    name: ""
                                });
                            }}
                        />

                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Enter Your Email
                        </label>

                        <input
                            className={`w-full px-4 py-3 border rounded-lg outline-none ${
                                errors.email
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            type="email"
                            placeholder="Enter Your Email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setErrors({
                                    ...errors,
                                    email: ""
                                });
                            }}
                        />

                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Enter Your Password
                        </label>

                        <input
                            className={`w-full px-4 py-3 border rounded-lg outline-none ${
                                errors.password
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            type="password"
                            autoComplete="new-password"
                            placeholder="Enter Your Password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setErrors({
                                    ...errors,
                                    password: ""
                                });
                            }}
                        />

                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Please Confirm Password
                        </label>

                        <input
                            className={`w-full px-4 py-3 border rounded-lg outline-none ${
                                errors.confirmPassword
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            type="password"
                            autoComplete="new-password"
                            placeholder="Confirm Your Password"
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                setErrors({
                                    ...errors,
                                    confirmPassword: ""
                                });
                            }}
                        />

                        {errors.confirmPassword && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.confirmPassword}
                            </p>
                        )}
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm text-center">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="text-green-600 text-sm text-center">
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Sign Up
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="text-indigo-600 font-semibold hover:underline"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default SignUp;
