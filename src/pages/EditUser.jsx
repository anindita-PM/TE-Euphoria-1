import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import UserForm from "../components/UserForm";
import { getUsers, updateUser } from "../utils/Storage";
import {
  validateUser,
  isDuplicateEmail,
} from "../utils/Validation";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const users = getUsers();

  const selectedUser = users.find(
    (user) => String(user.id) === String(id)
  );


  if (!selectedUser) {
    return (
      <div className="p-10 text-center">
        <h2 className="mb-4 text-2xl font-bold">
          User not found
        </h2>

        <button
          onClick={() => navigate("/dashboard")}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  
  const handleUpdateUser = (formData) => {
  
    const error = validateUser(formData);

    if (error) {
      return error;
    }

    const currentUsers = getUsers();

    
    if (isDuplicateEmail(formData.email, currentUsers, id)) {
      return "This email already exists";
    }

    updateUser(id, formData);

    navigate("/dashboard");

    return null;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-6">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Edit User
        </h1>

        <UserForm
          initialData={selectedUser}
          onSubmit={handleUpdateUser}
          buttonText="Update User"
        />
      </div>
    </div>
  );
};

export default EditUser;
