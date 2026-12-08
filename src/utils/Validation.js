export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
};

export const validateUserFields = (
    formData,
    { requirePassword = true } = {}
) => {
    const errors = {};

    const name = formData.name || "";
    const email = formData.email || "";
    const password = formData.password || "";

    if (!name.trim()) {
        errors.name = "Name is required";
    }

    if (!email.trim()) {
        errors.email = "Email is required";
    } else if (!validateEmail(email)) {
        errors.email = "Please enter a valid email address";
    }

    if (requirePassword && !password) {
        errors.password = "Password is required";
    } else if (password && password.length < 6) {
        errors.password = "Password must be at least 6 characters";
    }

    if (!formData.role) {
        errors.role = "Role is required";
    }

    if (!formData.status) {
        errors.status = "Status is required";
    }

    return errors;
};
export const validateUser = (formData) => {
    const errors = validateUserFields(formData);
    return Object.values(errors)[0] || null;
};
export const isDuplicateEmail = (
    email,
    users,
    excludeId = null
) => {
    return users.some(
        (user) =>
            (user.email || "").toLowerCase() ===
                email.trim().toLowerCase() &&
            (
                excludeId === null ||
                String(user.id) !== String(excludeId)
            )
    );
};
