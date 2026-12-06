export const validateUser = (formData) => {
  const { name, email, role, status } = formData;

  if (!name.trim() || !email.trim() || !role || !status) {
    return "All fields are required!";
  }

  
  const emailType = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailType.test(email)) {
    return "Please enter a valid email address!";
  }

  return null;
};

export const isDuplicateEmail = (email, users, excludeId = null) => {
  return users.some(
    (user) =>
      user.email.toLowerCase() === email.trim().toLowerCase() &&
      user.id !== excludeId
  );
};
