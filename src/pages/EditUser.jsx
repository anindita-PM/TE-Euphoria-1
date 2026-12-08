import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "../components/Navbar";
import UserForm from "../components/UserForm";
import { getUsers, updateUser } from "../utils/Storage";

const EditUser = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user] = useState(() =>
        getUsers().find(
            (item) => String(item.id) === String(id)
        )
    );

    const handleUpdateUser = (formData) => {
        try {
            const updatedData = {
                ...formData,
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
            };

            if (!updatedData.password) {
                delete updatedData.password;
            }

            const updated = updateUser(id, updatedData);

            if (!updated) {
                return "User could not be updated. Please try again.";
            }

            try {
                const loggedInUser = JSON.parse(
                    localStorage.getItem("loggedInUser")
                );

                if (
                    loggedInUser &&
                    String(loggedInUser.id) === String(id)
                ) {
                    const updatedSession = {
                        ...loggedInUser,
                        name: updatedData.name,
                        email: updatedData.email,
                        role: updatedData.role,
                        status: updatedData.status,
                    };

                    localStorage.setItem(
                        "loggedInUser",
                        JSON.stringify(updatedSession)
                    );
                }
            } catch (sessionError) {
                console.error(
                    "Error updating login session:",
                    sessionError
                );
            }

            navigate("/dashboard");
            return null;
        } catch (error) {
            return error.message || "Unable to update user";
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-100">
                <Navbar />

                <div className="p-8 text-center">
                    <h2 className="mb-4 text-2xl font-bold text-red-600">
                        User not found
                    </h2>

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="p-6">
                <h1 className="mb-6 text-center text-3xl font-bold">
                    Edit User
                </h1>

                <UserForm
                    initialData={user}
                    onSubmit={handleUpdateUser}
                    buttonText="Update User"
                    requirePassword={false}
                />
            </div>
        </div>
    );
};

export default EditUser;
