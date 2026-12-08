import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoutes() {

    const loggedInUser = (() => {
        try {
            return JSON.parse(
                localStorage.getItem('loggedInUser')
            );
        } catch {
            return null;
        }
    })();

    if (
        !loggedInUser ||
        typeof loggedInUser !== 'object' ||
        Array.isArray(loggedInUser) ||
        typeof loggedInUser.email !== 'string' ||
        !loggedInUser.email.trim()
    ) {
        localStorage.removeItem('loggedInUser');
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoutes;


