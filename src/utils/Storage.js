const USERS_KEY = "users";
const SESSION_KEY = "loggedInUser";


export const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);

  return users ? JSON.parse(users) : [];
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};


export const addUser = (user) => {
  const users = getUsers();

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

  const updatedUsers = users.map((user) =>
    String(user.id) === String(id)
      ? { ...user, ...updatedData, id: user.id }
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


export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};
