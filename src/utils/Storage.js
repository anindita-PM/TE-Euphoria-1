import defaultUser from "../data/User.json";

const USERS_KEY = "users";
const SESSION_KEY = "loggedInUser";

export const getUsers = () => {
    try {
        const storedUsers = localStorage.getItem(USERS_KEY);

        if (storedUsers === null) {
            localStorage.setItem(
                USERS_KEY,
                JSON.stringify(defaultUser)
            );

            return defaultUser;
        }

        const users = JSON.parse(storedUsers);

        if (!Array.isArray(users)) {
            localStorage.setItem(
                USERS_KEY,
                JSON.stringify(defaultUser)
            );

            return defaultUser;
        }

        return users;

    } catch (error) {
        console.error("Error reading users:", error);

        localStorage.setItem(
            USERS_KEY,
            JSON.stringify(defaultUser)
        );

        return defaultUser;
    }
};


export const saveUsers = (users) => {
    if (!Array.isArray(users)) {
        throw new Error("Users data must be an array");
    }

    localStorage.setItem(
        USERS_KEY,
        JSON.stringify(users)
    );
};

export const addUser = (user) => {
    const users = getUsers();
    const duplicateEmail = users.some(
        (existingUser) =>
            (existingUser.email || "").toLowerCase() ===
            (user.email || "").trim().toLowerCase()
    );

    if (duplicateEmail) {
        throw new Error("This email is already registered");
    }

    const newUser = {
        ...user,
        id: crypto.randomUUID(),
    };

    users.push(newUser);

    saveUsers(users);

    return newUser;
};

export const updateUser = (id, updatedData) => {
    const users = getUsers();

    const userExists = users.some(
        (user) => String(user.id) === String(id)
    );

    if (!userExists) {
        return false;
    }

    if (updatedData.email) {
        const duplicateEmail = users.some(
            (user) =>
                String(user.id) !== String(id) &&
                (user.email || "").toLowerCase() ===
                    updatedData.email.trim().toLowerCase()
        );

        if (duplicateEmail) {
            throw new Error("This email is already registered");
        }
    }

    const updatedUsers = users.map((user) =>
        String(user.id) === String(id)
            ? {
                ...user,
                ...updatedData,
                id: user.id,
            }
            : user
    );

    saveUsers(updatedUsers);

    return true;
};

export const deleteUser = (id) => {
    const users = getUsers();

    const filteredUsers = users.filter(
        (user) => String(user.id) !== String(id)
    );

    if (filteredUsers.length === users.length) {
        return false;
    }

    saveUsers(filteredUsers);

    return true;
};

export const getSession = () => {
    try {
        const session = localStorage.getItem(SESSION_KEY);

        if (!session) {
            return null;
        }

        const user = JSON.parse(session);

        if (
            !user ||
            typeof user !== "object" ||
            Array.isArray(user) ||
            typeof user.email !== "string" ||
            !user.email.trim()
        ) {
            return null;
        }

        return user;

    } catch (error) {
        console.error("Error reading session:", error);
        return null;
    }
};

export const clearSession = () => {
    localStorage.removeItem(SESSION_KEY);
};
