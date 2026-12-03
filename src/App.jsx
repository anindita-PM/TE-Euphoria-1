
import { useState } from 'react';

import SignUp from './components/SignUp';
import Login from './components/Login';
import DashBoard from './components/DashBoard';

function App() {
    const [currentPage, setCurrentPage] = useState("signup");
    const [loggedInUser, setLoggedInUser] = useState(null);

    return (
        <div>
            {currentPage === "signup" && (
                <SignUp
                    onSignupSuccess={() => setCurrentPage("login")}
                />
            )}

            {currentPage === "login" && (
                <Login
                    onLoginSuccess={(user) => {
                        setLoggedInUser(user);
                        setCurrentPage("dashboard");
                    }}
                    onGoToSignup={() => setCurrentPage("signup")}
                />
            )}

            {currentPage === "dashboard" && (
                <DashBoard
                    user={loggedInUser}
                />
            )}
        </div>
    );
}

export default App;

