
// import { useEffect, useState } from 'react';
// import useDebounce from './hooks/useDebounce';

// function DashBoard() {
//     const [users, setUsers] = useState([]);
//     const [search, setSearch] = useState("");

//     const debouncedSearch = useDebounce(search, 500);

//     useEffect(() => {
//         const savedUsers = JSON.parse(
//             localStorage.getItem('users') || '[]'
//         );

//         setUsers(savedUsers);
//     }, [])

//     const handleDelete = (id) => {
//         const confirmDelete = window.confirm(
//             'Are you sure you want to delete this user...'
//         )

//         if (!confirmDelete)
//              return;

//         const updatedUsers = users.filter(
//             (user) => user.id !== id
//         )

//         setUsers(updatedUsers);

//         localStorage.setItem(
//             'users',
//             JSON.stringify(updatedUsers)
//         )
//     }

//     const handleEdit = (user) => {
//         const newName = prompt('Enter new name:', user.name);

//         if (newName === null || !newName.trim()) return;

//         const newEmail = prompt('Enter new email:', user.email);

//         if (newEmail === null || !newEmail.trim()) return;

//         const updatedUsers = users.map((e) =>
//             e.id === user.id
//                 ? {
//                     ...e,
//                     name: newName.trim(),
//                     email: newEmail.trim().toLowerCase()
//                 }
//                 : e
//         );

//         setUsers(updatedUsers);

//         localStorage.setItem(
//             'users',
//             JSON.stringify(updatedUsers)
//         );
//     };

//     const filteredUsers = users.filter((user) =>
//         (user.name || '').toLowerCase().includes(debouncedSearch.toLowerCase()) ||
//         (user.email || '').toLowerCase().includes(debouncedSearch.toLowerCase())
//     );

//     return (
//         <div className="min-h-screen bg-gray-100 p-4 sm:p-8">

//             <div className="max-w-7xl mx-auto">

//                 <h1 className="text-3xl font-bold text-gray-800 mb-2">
//                     User Management
//                 </h1>

//                 <p className="text-gray-500 mb-8">
//                     Manage all your registered users here.
//                 </p>

//                 <div className="mb-6">
//                     <input
//                         type="text"
//                         placeholder="Search by name or email..."
//                         value={search}
//                         onChange={(e) => setSearch(e.target.value)}
//                         className="w-full sm:w-96 px-4 py-3 border border-gray-300 rounded-lg "
//                     />
//                 </div>

//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden">

//                     <div className="p-5 border-b">
//                         <h2 className="text-xl font-semibold text-gray-800">
//                             All Users ({filteredUsers.length})
//                         </h2>
//                     </div>

//                     <div className="overflow-x-auto">

//                         <table className="w-full text-left">

//                             <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
//                                 <tr>
//                                     <th className="px-6 py-4">User</th>
//                                     <th className="px-6 py-4">Role</th>
//                                     <th className="px-6 py-4">Status</th>
//                                     <th className="px-6 py-4">Last Login</th>
//                                     <th className="px-6 py-4">Actions</th>
//                                 </tr>
//                             </thead>

//                             <tbody className="divide-y divide-gray-200">

//                                 {filteredUsers.length > 0 ? (
//                                     filteredUsers.map((user) => (

//                                         <tr key={user.id} className="hover:bg-gray-50">

//                                             <td className="px-6 py-4">
//                                                 <div className="font-semibold text-gray-800">
//                                                     {user.name}
//                                                 </div>
//                                                 <div className="text-sm text-gray-500">
//                                                     {user.email}
//                                                 </div>
//                                             </td>

//                                             <td className="px-6 py-4 text-gray-700">
//                                                 {user.role || 'User'}
//                                             </td>

//                                             <td className="px-6 py-4">
//                                                 <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
//                                                     {user.status || 'Active'}
//                                                 </span>
//                                             </td>

//                                             <td className="px-6 py-4 text-gray-600 text-sm">
//                                                 {user.lastLogin
//                                                     ? new Date(user.lastLogin).toLocaleString()
//                                                     : 'Never logged in'}
//                                             </td>

//                                             <td className="px-6 py-4">
//                                                 <div className="flex gap-3">

//                                                     <button
//                                                         onClick={() => handleEdit(user)}
//                                                         className="text-blue-600 hover:text-blue-800 font-semibold"
//                                                     >
//                                                         Edit
//                                                     </button>

//                                                     <button
//                                                         onClick={() => handleDelete(user.id)}
//                                                         className="text-red-600 hover:text-red-800 font-semibold"
//                                                     >
//                                                         Delete
//                                                     </button>

//                                                 </div>
//                                             </td>

//                                         </tr>

//                                     ))
//                                 ) : (

//                                     <tr>
//                                         <td
//                                             colSpan="5"
//                                             className="text-center py-12 text-gray-500"
//                                         >
//                                             {search
//                                                 ? 'No users found matching your search.'
//                                                 : 'No registered users found.'
//                                             }
//                                         </td>
//                                     </tr>

//                                 )}

//                             </tbody>

//                         </table>

//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default DashBoard;



import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import UserTable from "../components/UserTable";
import { getUsers, deleteUser } from "../utils/Storage";
import useDebounce from "../hooks/useDebounce";

const Dashboard = () => {
  const navigate = useNavigate();

  // Get users from localStorage
  const [users, setUsers] = useState(() => getUsers());

  // Search state
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  // Search users by name or email
  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        user.email.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [users, debouncedSearch]);

  // Delete functionality
  const handleDelete = (id) => {
    const success = deleteUser(id);

    if (success) {
      setUsers((prevUsers) =>
        prevUsers.filter((user) => user.id !== id)
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>

            <p className="mt-2 text-gray-500">
              Manage all your users here.
            </p>
          </div>

          <button
            onClick={() => navigate("/users/new")}
            className="rounded bg-blue-600 px-5 py-3 text-white"
          >
             Add New User
          </button>
        </div>
        <div className="mb-6 rounded-lg bg-white p-5 shadow">
          <h2 className="text-lg font-semibold">Total Users</h2>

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
