import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateUserFields } from "../utils/Validation";

const UserForm = ({
    initialData,
    onSubmit,
    buttonText,
    requirePassword = true,
}) => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        email: initialData?.email || "",
        password: "",
        role: initialData?.role || "User",
        status: initialData?.status || "Active",
    });

    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));

        setFormError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validateUserFields(formData, {
            requirePassword,
        });

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        try {
            const result = onSubmit({
                ...formData,
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
            });

            if (typeof result === "string") {
                setFormError(result);
            }
        } catch (error) {
            setFormError(
                error.message || "Something went wrong"
            );
        }
    };

    const inputClass = (field) =>
        `w-full rounded-lg border px-4 py-2 outline-none ${
            errors[field]
                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-gray-300 focus:border-blue-500"
        }`;

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-xl space-y-5 rounded-xl bg-white p-6 shadow"
        >
            {formError && (
                <p className="rounded bg-red-100 p-3 text-sm text-red-600">
                    {formError}
                </p>
            )}

            <div>
                <label className="mb-1 block font-medium">
                    Name
                </label>

                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass("name")}
                    placeholder="Enter name"
                />

                {errors.name && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.name}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-1 block font-medium">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass("email")}
                    placeholder="Enter email"
                />

                {errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.email}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-1 block font-medium">
                    Password {requirePassword ? "" : "(Optional)"}
                </label>

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={inputClass("password")}
                    placeholder={
                        requirePassword
                            ? "Enter password"
                            : "Leave blank to keep current password"
                    }
                />

                {errors.password && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.password}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-1 block font-medium">
                    Role
                </label>

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className={inputClass("role")}
                >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                </select>

                {errors.role && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.role}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-1 block font-medium">
                    Status
                </label>

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass("status")}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

                {errors.status && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.status}
                    </p>
                )}
            </div>

            <div className="flex gap-3">
                <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                    {buttonText}
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    className="rounded-lg bg-gray-200 px-5 py-2 text-gray-700 hover:bg-gray-300"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default UserForm;
