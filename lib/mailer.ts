import nodemailer from "nodemailer";

type Mail = {
  subject: string;
  text: string;
  html: string;
  replyTo?: { name: string; address: string };
};

/* Server only: reads the SMTP credentials from the environment. */
export async function sendEnquiryMail({ subject, text, html, replyTo }: Mail) {
  const {
    SMTP_HOST,
    SMTP_PORT = "465",
    SMTP_USER,
    SMTP_PASS,
    ENQUIRY_FROM,
    ENQUIRY_TO,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_FROM || !ENQUIRY_TO) {
    throw new Error("Email is not configured: check the SMTP_* and ENQUIRY_* variables");
  }

  const port = Number(SMTP_PORT);

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // 465 is SSL; 587 upgrades with STARTTLS
    requireTLS: port === 587,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  await transport.sendMail({
    from: { name: "Shreeji Tours Website", address: ENQUIRY_FROM },
    to: ENQUIRY_TO,
    replyTo,
    subject,
    text,
    html,
  });
}
