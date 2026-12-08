import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import UserTable from "../components/UserTable";

import {
    getUsers,
    deleteUser,
    clearSession
} from "../utils/Storage";

import useDebounce from "../hooks/useDebounce";

const Dashboard = () => {
    const navigate = useNavigate();

    const [users, setUsers] = useState(() => getUsers());
    const [search, setSearch] = useState("");

    const debouncedSearch = useDebounce(search, 500);

    const getLoggedInUser = () => {
        try {
            return JSON.parse(
                localStorage.getItem("loggedInUser")
            );
        } catch {
            return null;
        }
    };

    const filteredUsers = useMemo(() => {
        const searchValue = debouncedSearch.trim().toLowerCase();

        return users.filter((user) => {
            const name = (user?.name || "").toLowerCase();
            const email = (user?.email || "").toLowerCase();

            return (
                name.includes(searchValue) ||
                email.includes(searchValue)
            );
        });
    }, [users, debouncedSearch]);

    const handleDelete = (id) => {
        const success = deleteUser(id);

        if (!success) {
            return;
        }

        const loggedInUser = getLoggedInUser();

        if (
            loggedInUser &&
            String(loggedInUser.id) === String(id)
        ) {
            clearSession();
            navigate("/login", { replace: true });
            return;
        }
        setUsers((prevUsers) =>
            prevUsers.filter(
                (user) => String(user.id) !== String(id)
            )
        );
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <div className="p-6">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <h1 className="text-3xl font-bold">
                            Dashboard
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Manage all your users here.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/users/new")}
                        className="rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                    >
                        Add New User
                    </button>

                </div>
                <div className="mb-6 rounded-lg bg-white p-5 shadow">

                    <h2 className="text-lg font-semibold">
                        Total Users
                    </h2>

                    <p className="mt-2 text-3xl font-bold text-blue-600">
                        {users.length}
                    </p>

                </div>
                <div className="mb-6">

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or email..."
                        className="w-full rounded-lg border bg-white p-3"
                    />

                </div>

                <UserTable
                    users={filteredUsers}
                    onDelete={handleDelete}
                />

            </div>

        </div>
    );
};

export default Dashboard;
