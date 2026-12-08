import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getUsers, saveUsers } from "../utils/Storage";
import { validateEmail } from "../utils/Validation";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        let newErrors = {};
        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!validateEmail(email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!password.trim()) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);
        setMessage("");
        setSuccess("");

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        const users = getUsers();

        const user = users.find(
            (u) =>
                (u.email || "").toLowerCase() ===
                email.trim().toLowerCase()
        );

        if (!user) {
            setMessage("Invalid email or password!");
            return;
        }

        if (user.status === "Inactive") {
            setMessage("Your account is inactive. Please contact the administrator.");
            return;
        }

        if (user.password !== password) {
            setMessage("Invalid email or password!");
            return;
        }

        const updatedUser = {
            ...user,
            lastLogin: new Date().toISOString()
        };

        const updatedUsers = users.map((u) =>
            String(u.id) === String(user.id)
                ? updatedUser
                : u
        );

        saveUsers(updatedUsers);

        const loggedInUser = {
            id: updatedUser.id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            status: updatedUser.status,
            lastLogin: updatedUser.lastLogin
        };

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(loggedInUser)
        );

        setSuccess("Login successful! Redirecting to dashboard...");

        setTimeout(() => {
            navigate("/dashboard", { replace: true });
        }, 700);
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">

                <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                    Login Account
                </h1>

                <form onSubmit={handleSubmit}>

                    <div className="space-y-7">

                        {/* Email Field */}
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
                                placeholder="Please Enter Your Email..."
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);

                                    setErrors((prev) => ({
                                        ...prev,
                                        email: ""
                                    }));

                                    setMessage("");
                                    setSuccess("");
                                }}
                            />

                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password Field */}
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
                                placeholder="Please Enter Your Password..."
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);

                                    setErrors((prev) => ({
                                        ...prev,
                                        password: ""
                                    }));

                                    setMessage("");
                                    setSuccess("");
                                }}
                            />

                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {message && (
                            <div
                                role="alert"
                                className="bg-red-100 text-red-700 border border-red-300 rounded-lg p-3 text-sm"
                            >
                                {message}
                            </div>
                        )}

                        
                        {success && (
                            <div
                                role="status"
                                className="bg-green-100 text-green-700 border border-green-300 rounded-lg p-3 text-sm"
                            >
                                {success}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg"
                        >
                            Login
                        </button>

                    </div>
                </form>

                <p className="text-center text-gray-600 mt-6">
                    Don't have an account?{" "}

                    <Link
                        to="/signup"
                        className="text-indigo-600 font-semibold hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Login;
