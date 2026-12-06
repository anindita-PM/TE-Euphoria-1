import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (!email.trim() || !password) {
            alert("Please enter your Email and Password first!");
            return;
        }

        const users = JSON.parse(
            localStorage.getItem("users") || "[]"
        );

        const user = users.find(
            (user) =>
                user.email.toLowerCase() === email.trim().toLowerCase() &&
                user.password === password
        );

        if (!user) {
            alert("Invalid Email or Password!");
            return;
        }

        const updatedUser = {
            ...user,
            lastLogin: new Date().toISOString()
        };

        const updatedUsers = users.map((u) =>
            u.email === user.email ? updatedUser : u
        );

        localStorage.setItem("users", JSON.stringify(updatedUsers));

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

        alert("Login Successful!");
        navigate("/dashboard");
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">

                <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                    Login Account
                </h1>

                <form onSubmit={handleSubmit}>

                    <div className="space-y-7">

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Enter Your Email
                            </label>

                            <input
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none"
                                type="email"
                                placeholder="Please Enter Your Email..."
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Enter Your Password
                            </label>

                            <input
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none"
                                type="password"
                                placeholder="Please Enter Your Password..."
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg"
                        >
                            Login
                        </button>

                    </div>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Don't have an account?{" "}

                    <span
                        onClick={() => navigate("/signup")}
                        className="text-indigo-600 font-semibold cursor-pointer  active:bg-blue-200 transition"
                    >
                        Sign Up
                    </span>
                </p>

            </div>
        </div>
    );
};

export default Login;
