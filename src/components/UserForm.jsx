import { useState } from "react";

const UserForm = ({
  initialData,
  onSubmit,
  buttonText,
}) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    role: initialData?.role || "User",
    status: initialData?.status || "Active",
  });

  const [error, setError] = useState("");

  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    const name = formData.name.trim();
    const email = formData.email.trim();

    if (!name || !email) {
      setError("Please fill in all required fields");
      return;
    }

    // if (name.length < 3) {
    //   setError("Name must contain at least 3 characters");
    //   return;
    // }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email");
      return;
    }

    // Send data to AddUser or EditUser
    const result = onSubmit({
      ...formData,
      name,
      email: email.toLowerCase(),
    });

    // Display error returned by parent component
    if (typeof result === "string") {
      setError(result);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-lg space-y-5 rounded-xl bg-white p-6"
    >
      {error && (
        <p className="rounded bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}
      <div>
        <label className="mb-2 block font-semibold">
          Name
        </label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
          className="w-full rounded border p-3"
        />
      </div>
      <div>
        <label className="mb-2 block font-semibold">
          Email
        </label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
          className="w-full rounded border p-3"
        />
      </div>
      <div>
        <label className="mb-2 block font-semibold">
          Role
        </label>

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full rounded border p-3"
        >
          <option value="User">User</option>
          <option value="Admin">Admin</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block font-semibold">
          Status
        </label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full rounded border p-3"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
      <button
        type="submit"
        className="w-full rounded bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
      >
        {buttonText}
      </button>
    </form>
  );
};

export default UserForm;
