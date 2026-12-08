import { NavLink, useNavigate } from "react-router-dom";
import { clearSession } from "../utils/Storage";

const Navbar = () => {
    const navigate = useNavigate();

    const loggedInUser = (() => {
        try {
            return JSON.parse(
                localStorage.getItem("loggedInUser")
            );
        } catch {
            return null;
        }
    })();

    const handleLogout = () => {
        clearSession();
        navigate("/login", { replace: true });
    };

    const navLinkStyle = ({ isActive }) =>
        isActive
            ? "text-blue-400 font-bold border-b-2 border-blue-400 pb-1"
            : "text-white hover:text-blue-300 transition";

    return (
        <nav className="flex flex-wrap items-center justify-between gap-4 bg-gray-900 px-6 py-4 text-white">

            <h1 className="text-xl font-bold">
                User Management
            </h1>

            <div className="flex flex-wrap items-center gap-5">

                <div className="text-sm">
                    <p className="font-semibold">
                        {loggedInUser?.name || "User"}
                    </p>

                    <p className="text-gray-400">
                        {loggedInUser?.role || "User"}
                    </p>
                </div>

                <NavLink
                    to="/dashboard"
                    className={navLinkStyle}
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/users/new"
                    className={navLinkStyle}
                >
                    Add User
                </NavLink>

                <button
                    onClick={handleLogout}
                    className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700 transition"
                >
                    Logout
                </button>

            </div>

        </nav>
    );
};

export default Navbar;
