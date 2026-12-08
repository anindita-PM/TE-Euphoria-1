import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import UserForm from "../components/UserForm";

import { addUser } from "../utils/Storage";

const AddUser = () => {
    const navigate = useNavigate();

    const handleAddUser = (formData) => {
        try {
            const newUser = {
                ...formData,
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
                role: formData.role,
                status: formData.status,
                lastLogin: null,
            };

            addUser(newUser);

            navigate("/dashboard");

            return null;

        } catch (error) {
            console.error("Add user error:", error);

            return error.message || "Unable to add user. Please try again.";
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <Navbar />

            <div className="p-6">

                <h1 className="mb-6 text-center text-3xl font-bold">
                    Add New User
                </h1>

                <UserForm
                    onSubmit={handleAddUser}
                    buttonText="Create User"
                />

            </div>

        </div>
    );
};

export default AddUser;