
const API_URL = (
    import.meta.env.VITE_API_URL ||
    "https://vedanai-backend.onrender.com"
).replace(/\/$/, "");

export const submitContact = async (formData, source) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 90000);
    let response;
    let responseBody;

    try {
        response = await fetch(`${API_URL}/api/contact`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...formData,
                source,
            }),
            signal: controller.signal,
        });

        responseBody = await response.text();
    } catch (error) {
        if (error.name === "AbortError") {
            throw new Error(
                "The request timed out. Please try again or email hello@vedanai.com."
            );
        }

        throw error;
    } finally {
        clearTimeout(timeoutId);
    }

    let result = {};

    if (responseBody) {
        try {
            result = JSON.parse(responseBody);
        } catch {
            result = {};
        }
    }

    if (!response.ok) {
        throw new Error(
            result.message ||
            `Unable to send inquiry (server returned ${response.status}).`
        );
    }

    if (!result.success || !result.message) {
        throw new Error("The contact service returned an invalid response.");
    }

    return result;
};
