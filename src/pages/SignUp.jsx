import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {

    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        try {

            if (
                !name.trim() ||
                !email.trim() ||
                !password ||
                !confirmPassword
            ) {
                setError('All fields are required');
                setSuccess('');
                return;
            }

            if (password.length < 6) {
                setError('Password must be at least 6 characters');
                setSuccess('');
                return;
            }

            if (password !== confirmPassword) {
                setError('Confirm password does not match');
                setSuccess('');
                return;
            }

            const existingUsers = JSON.parse(
                localStorage.getItem('users') || '[]'
            );

            const duplicateUser = existingUsers.find(
                (user) =>
                    user.email.toLowerCase() ===
                    email.trim().toLowerCase()
            );

            if (duplicateUser) {
                setError('This email is already registered');
                setSuccess('');
                return;
            }

            const newUser = {
                id: crypto.randomUUID(),
                name: name.trim(),
                email: email.trim().toLowerCase(),
                password: password,
                role: "User",
                status: "Active",
                lastLogin: null
            };

            const addUser = [...existingUsers, newUser];

            localStorage.setItem(
                'users',
                JSON.stringify(addUser)
            );

            setError('');
            setSuccess('Account created successfully');

            navigate("/login");

        } catch (error) {
            console.error('Signup error:', error);
            setError('Something went wrong. Please try again.');
            setSuccess('');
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

                <form className="space-y-5" onSubmit={handleSubmit}>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Enter Your Full Name
                        </label>

                        <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                            type="text"
                            placeholder="Enter Your Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Enter Your Email
                        </label>

                        <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                            type="email"
                            placeholder="Enter Your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Enter Your Password
                        </label>

                        <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                            type="password"
                            autoComplete="new-password"
                            placeholder="Enter Your Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Please Confirm Password
                        </label>

                        <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                            type="password"
                            autoComplete="new-password"
                            placeholder="Confirm Your Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="text-green-600 text-sm">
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

                    <span
                        onClick={() => navigate("/login")}
                        className="text-indigo-600 font-semibold cursor-pointer active:bg-blue-200 transition"
                    >
                        Login
                    </span>
                </p>

            </div>
        </div>
    );
};

export default SignUp;
