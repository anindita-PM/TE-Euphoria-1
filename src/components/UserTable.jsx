import { useState } from "react";
import { useNavigate } from "react-router-dom";

const UserTable = ({ users, onDelete }) => {
    const navigate = useNavigate();

    const [deleteId, setDeleteId] = useState(null);

    const formatLastLogin = (lastLogin) => {
        if (!lastLogin) {
            return "Never";
        }

        const date = new Date(lastLogin);

        if (Number.isNaN(date.getTime())) {
            return "Never";
        }

        return date.toLocaleString();
    };

    const handleDelete = (id) => {
        onDelete(id);
        setDeleteId(null);
    };

    return (
        <div className="overflow-x-auto rounded-lg bg-white">

            <table className="w-full text-left">

                <thead className="bg-gray-200">
                    <tr>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Role</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Last Login</th>
                        <th className="p-4">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {users.length > 0 ? (
                        users.map((user) => (

                            <tr
                                key={user.id}
                                className="border-b"
                            >

                                <td className="p-4">
                                    {user.name || "N/A"}
                                </td>

                                <td className="p-4">
                                    {user.email || "N/A"}
                                </td>

                                <td className="p-4">
                                    {user.role || "N/A"}
                                </td>

                                <td className="p-4">

                                    <span
                                        className={
                                            user.status === "Active"
                                                ? "rounded bg-green-100 px-3 py-1 text-green-700"
                                                : "rounded bg-red-100 px-3 py-1 text-red-700"
                                        }
                                    >
                                        {user.status || "Unknown"}
                                    </span>

                                </td>
                                <td className="p-4">
                                    {formatLastLogin(user.lastLogin)}
                                </td>
                                <td className="p-4">

                                    {deleteId === user.id ? (

                                        <div className="flex flex-wrap items-center gap-2">

                                            <button
                                                onClick={() => handleDelete(user.id)}
                                                className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                                            >
                                                Confirm
                                            </button>

                                            <button
                                                onClick={() => setDeleteId(null)}
                                                className="rounded bg-gray-300 px-3 py-1 hover:bg-gray-400"
                                            >
                                                Cancel
                                            </button>

                                        </div>

                                    ) : (

                                        <div className="flex gap-2">

                                            <button
                                                onClick={() =>
                                                    navigate(`/users/edit/${user.id}`)
                                                }
                                                className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => setDeleteId(user.id)}
                                                className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    )}

                                </td>

                            </tr>

                        ))
                    ) : (

                        <tr>
                            <td
                                colSpan="6"
                                className="p-6 text-center text-gray-500"
                            >
                                No users found
                            </td>
                        </tr>

                    )}

                </tbody>

            </table>

        </div>
    );
};

export default UserTable;
