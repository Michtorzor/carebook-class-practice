import nodemailer from "nodemailer";

export async function sendEmail({ to, subject, text }) {
     if (!process.env.SMTP_HOST) {
        if (process.env.NODE_ENV !== "test") {
            console.log(`\n--- EMAIL (console only) ---\n TO: ${to}\n Subject: ${subject}\n\n${text}\n---\n`);
        }
        return;
     }
     const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        auth: { user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        },
        tls: {
            // By-pass self-signed certificate rejection in local dev
            rejectUnauthorized: false,
        }
     });
     await transport.sendMail({
        from: process.env.EMAIL_FROM, to, subject, text
     });
}