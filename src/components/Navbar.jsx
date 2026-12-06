import { Link, useNavigate } from "react-router-dom";
import { clearSession } from "../utils/Storage";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 bg-gray-900 px-6 py-4 text-white">
      <h1 className="text-xl font-bold">User Management</h1>

      <div className="flex items-center gap-5">
        <Link to="/dashboard" className="hover:text-blue-300">
          Dashboard
        </Link>

        <Link to="/users/new" className="hover:text-blue-300">
          Add User
        </Link>

        <button
          onClick={handleLogout}
          className="rounded bg-red-600 px-4 py-2"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;