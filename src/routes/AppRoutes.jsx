import { Routes, Route, Navigate, Outlet } from 'react-router-dom';

import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import DashBoard from '../pages/DashBoard';
import AddUser from '../pages/AddUser';
import EditUser from '../pages/EditUser';

import ProtectedRoutes from './ProtectedRoutes';

function getLoggedInUser() {
    try {
        const user = JSON.parse(
            localStorage.getItem('loggedInUser')
        );

        if (
            user &&
            typeof user === 'object' &&
            !Array.isArray(user) &&
            typeof user.email === 'string' &&
            user.email.trim()
        ) {
            return user;
        }

        localStorage.removeItem('loggedInUser');
        return null;

    } catch {
        localStorage.removeItem('loggedInUser');
        return null;
    }
}

function GuestRoutes() {
    const loggedInUser = getLoggedInUser();

    if (loggedInUser) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

function HomeRedirect() {
    const loggedInUser = getLoggedInUser();

    return (
        <Navigate
            to={loggedInUser ? "/dashboard" : "/login"}
            replace
        />
    );
}

function AppRoutes() {

    return (
        <Routes>

            <Route path="/" element={<HomeRedirect />} />

            <Route element={<GuestRoutes />}>
                <Route path="/signup" element={<SignUp />} />
                <Route path="/login" element={<Login />} />
            </Route>

            <Route element={<ProtectedRoutes />}>

                <Route
                    path="/dashboard"
                    element={<DashBoard />}
                />

                <Route
                    path="/users/new"
                    element={<AddUser />}
                />

                <Route
                    path="/users/edit/:id"
                    element={<EditUser />}
                />

            </Route>

            <Route
                path="*"
                element={<HomeRedirect />}
            />

        </Routes>
    );
}

export default AppRoutes;
