let express = require("express");
let nodemailer = require("nodemailer");
let cors = require("cors");
let dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Contact Form Route
app.post("/send-email", async (req, res) => {
  const { name, email, subject, message } = req.body;
  console.log("Contact:", req.body);

  if (!name || !email || !subject || !message)
    return res.status(400).json({ error: "All fields are required" });

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const adminMail = {
      from: `"${name}" <${email}>`,
      to: "eurotech_rkj@yahoo.com",
      subject: `📩 New Message: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Subject:</b> ${subject}</p>
        <p><b>Message:</b><br>${message}</p>
      `,
    };

    await transporter.sendMail(adminMail);

    // Thank you mail
    const thankYouMail = {
      from: `"Eurotech Support" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Thank you for contacting Eurotech!",
      html: `
        <h3>Hi ${name},</h3>
        <p>We have received your message:</p>
        <blockquote>${message}</blockquote>
        <p>Our team will respond within 24–48 hours.</p>
      `,
    };

    await transporter.sendMail(thankYouMail);

    return res.status(200).json({ message: "Emails sent successfully" });
  } catch (error) {
    console.error("Email error:", error);
    return res.status(500).json({ error: "Failed to send email" });
  }
});


// ✅ Enquiry Form Route
app.post("/send-enquiry", async (req, res) => {
  const { name, email, phone, description } = req.body;
  console.log("Enquiry:", req.body);

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: "eurotech_rkj@yahoo.com",
      subject: "📨 New Enquiry Received",
      html: `
        <h2>New Enquiry Received</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Description:</b> ${description}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: "Enquiry sent successfully!" });
  } catch (error) {
    console.error("Error sending enquiry:", error);
    return res.status(500).json({ success: false, message: "Failed to send enquiry." });
  }
});


// ✅ Render picks this automatically
const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
