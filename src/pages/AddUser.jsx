import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import UserForm from "../components/UserForm";
import { getUsers, addUser } from "../utils/Storage";
import {
  validateUser,
  isDuplicateEmail,
} from "../utils/Validation";

const AddUser = () => {
  const navigate = useNavigate();

  const handleAddUser = (formData) => {
    // Validate form data
    const error = validateUser(formData);

    if (error) {
      return error;
    }

    const users = getUsers();

    // Check duplicate email
    if (isDuplicateEmail(formData.email, users)) {
      return "This email already exists";
    }

    // Create new user
    const newUser = {
      ...formData,
      password: "",
      lastLogin: null,
    };

    // Save user
    addUser(newUser);

    // Navigate to dashboard
    navigate("/dashboard");

    return null;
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

