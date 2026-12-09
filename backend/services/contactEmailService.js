import { emailFrom, emailTo, resendClient } from "../config/email.js";

export function sendContactEmail({
    name,
    email,
    company,
    phone,
    service,
    message,
    formSource,
}) {
    return resendClient.emails.send({
        from: emailFrom,
        to: [emailTo],
        replyTo: email.trim(),
        subject: `New VedanAI Inquiry - ${service.trim()}`,
        text: `
                NEW VEDANAI CONTACT INQUIRY

                Source: ${formSource}

                Name: ${name.trim()}
                Email: ${email.trim()}
                Company: ${company?.trim() || "Not provided"}
                Phone: ${phone?.trim() || "Not provided"}

                Selected Service: ${service.trim()}

                Message:
                ${message.trim()}
            `,
    });
}
