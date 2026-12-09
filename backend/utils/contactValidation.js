const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getContactValidationError(payload) {
    const {
        name,
        email,
        company,
        phone,
        service,
        message,
    } = payload ?? {};

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof service !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !service.trim() ||
        !message.trim()
    ) {
        return "Please fill in all required fields.";
    }

    if (
        (company != null && typeof company !== "string") ||
        (phone != null && typeof phone !== "string")
    ) {
        return "Invalid form data.";
    }

    if (
        name.length > 100 ||
        email.length > 254 ||
        (company?.length ?? 0) > 150 ||
        (phone?.length ?? 0) > 30 ||
        service.length > 100 ||
        message.length > 5000
    ) {
        return "One or more fields are too long.";
    }

    if (!emailRegex.test(email.trim())) {
        return "Please enter a valid email address.";
    }

    return null;
}
