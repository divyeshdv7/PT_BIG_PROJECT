
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const nodemailer = require("nodemailer");
const { rateLimit } = require("express-rate-limit");
const { z } = require("zod");

const requiredEnv = ["EMAIL_USER", "EMAIL_APP_PASSWORD"];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}`);
    process.exit(1);
  }
}

const app = express();
const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(helmet());

const allowedOrigins = (
  process.env.FRONTEND_URL || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST"],
  })
);

app.use(express.json({ limit: "10kb" }));

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  phone: z.string().trim()
    .max(20)
    .refine(
      (value) => value === "" || /^[+\d\s().-]{7,20}$/.test(value),
      "Please enter a valid phone number."
    )
    .optional(),
  subject: z.string()
  .trim()
  .min(3)
  .max(120)
  .regex(/^[^\r\n]+$/, "Subject cannot contain line breaks."),
  message: z.string().trim().min(10).max(3000),
}).strict();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PT BIG Project House backend is running!",
    status: "Online",
  });
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  const result = contactSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Please check your submitted information.",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  const { name, email, phone, subject, message } = result.data;
  console.log("Contact form submission received.");
  try {
    await transporter.sendMail({
      from: `"PT BIG Project House Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Website Inquiry: ${subject}`,
      text: `
New contact form submission

Name: ${name}
Email: ${email}
Subject: ${subject}
Phone: ${phone || "Not provided"}

Message:
${message}
      `,
    });

    console.log("Contact email sent successfully.");

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
  console.error("Email delivery failed:", {
    message: error.message,
    code: error.code,
    responseCode: error.responseCode,
    command: error.command,
  });

  return res.status(500).json({
    success: false,
    message: "Unable to send your message right now. Please try again later.",
  });
}
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
