
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import Dashboard from '../pages/Dashboard';
import AddUser from '../pages/AddUser';
import EditUser from '../pages/EditUser';
import ProtectedRoutes from './ProtectedRoutes';

function AppRoutes() {

    return (
        <Routes>

           

            <Route path="/" element={<Navigate to="/signup" replace />} />

            <Route path="/signup" element={<SignUp />} />

            <Route path="/login" element={<Login />} />


            

            <Route element={<ProtectedRoutes />}>

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/users/new" element={<AddUser />} />

                <Route path="/users/edit/:id" element={<EditUser />} />

            </Route>



            <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>
    );
}

export default AppRoutes;
