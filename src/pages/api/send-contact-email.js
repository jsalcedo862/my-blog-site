import { Resend } from "resend";
import { contactEmail } from "../../../lib/emailTemplates";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, message, type } = req.body;

  if (!name || !email || !message || !type) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email address" });
  }

  if (message.length > 2000) {
    return res.status(400).json({ error: "Message too long" });
  }

  try {
    const subject =
      type === "issue"
        ? `Issue Report from ${name}`
        : `Contact Message from ${name}`;

    const emailHtml = contactEmail({ name, email, message, type });

    await resend.emails.send({
      from: "noreply@shop.3krecordshop.com",
      to: process.env.ADMIN_EMAIL || "contact@3krecordshop.com",
      replyTo: email,
      subject,
      html: emailHtml,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Contact email error:", err);
    return res.status(500).json({ error: "Failed to send message" });
  }
}
