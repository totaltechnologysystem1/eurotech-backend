

// let express = require("express")
// let nodemailer = require("nodemailer")
// let cors = require("cors")
// let dotenv = require("dotenv")

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.post("/send-email", async (req, res) => {
//   const { name, email, subject, message } = req.body;

//   if (!name || !email || !subject || !message)
//     return res.status(400).json({ error: "All fields are required" });

//   try {
//     // ✅ Main transporter (for sending to admin)
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     // ✅ Mail to Admin
//     const adminMail = {
//       from: `"${name}" <${email}>`,
//       to: "santoshkumarbharati703@gmail.com", // 👉 replace with your company mail
//       subject: `📩 New Message: ${subject}`,
//       html: `
//         <h2>New Contact Form Submission</h2>
//         <p><b>Name:</b> ${name}</p>
//         <p><b>Email:</b> ${email}</p>
//         <p><b>Subject:</b> ${subject}</p>
//         <p><b>Message:</b><br>${message}</p>
//         <hr />
//         <p style="font-size:12px;color:#888;">This message was sent from the Eurotech Contact Form.</p>
//       `,
//     };

//     await transporter.sendMail(adminMail);

//     // ✅ Thank You mail to user
//     const thankYouMail = {
//       from: `"Eurotech Support" <${process.env.EMAIL_USER}>`,
//       to: email,
//       subject: "Thank you for contacting Eurotech!",
//       html: `
//         <h3>Hi ${name},</h3>
//         <p>Thank you for reaching out to <b>Eurotech</b>. We have received your message:</p>
//         <blockquote style="border-left:3px solid #007BFF;padding-left:10px;color:#555;">
//           ${message}
//         </blockquote>
//         <p>Our team will get back to you within 24–48 hours.</p>
//         <p>Best regards,<br><b>Eurotech Support Team</b></p>
//       `,
//     };

//     await transporter.sendMail(thankYouMail);

//     console.log("✅ Both emails sent successfully");
//     res.status(200).json({ message: "Emails sent successfully" });
//   } catch (error) {
//     console.error("❌ Email error:", error);
//     res.status(500).json({ error: "Failed to send email" });
//   }
// });
// app.post("/send-enquiry", async (req, res) => {
//   const { name, email, phone, description } = req.body;

//   try {
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     const mailOptions = {
//       from: `"${name}" <${email}>`,
//       to: "santoshkumarbharati730@gmail.com", // 👈 replace with your company mail
//       subject: "📨 New Enquiry Received",
//       html: `
//         <h2>New Enquiry from EuroTech Website</h2>
//         <p><b>Name:</b> ${name}</p>
//         <p><b>Email:</b> ${email}</p>
//         <p><b>Phone:</b> ${phone}</p>
//         <p><b>Description:</b> ${description}</p>
//       `,
//     };

//     await transporter.sendMail(mailOptions);
//     res.status(200).json({ success: true, message: "Email sent successfully!" });
//   } catch (error) {
//     console.error("Error sending email:", error);
//     res.status(500).json({ success: false, message: "Failed to send email." });
//   }
// });

// app.listen(5000, () => {
//   console.log("🚀 Server running on http://localhost:5000");
// });








let express = require("express")
let nodemailer = require("nodemailer")
let cors = require("cors")
let dotenv = require("dotenv")

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send-email", async (req, res) => {
  const { name, email, subject, message } = req.body;
  console.log(name,email,subject,message)

  if (!name || !email || !subject || !message)
    return res.status(400).json({ error: "All fields are required" });

  try {
    // ✅ Main transporter (for sending to admin)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  

    // ✅ Mail to Admin
    const adminMail = {
      from: `"${name}" <${email}>`,
      to: "eurotech_rkj@yahoo.com", // 👉 replace with your company mail
      subject: `📩 New Message: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Subject:</b> ${subject}</p>
        <p><b>Message:</b><br>${message}</p>
        <hr />
        <p style="font-size:12px;color:#888;">This message was sent from the Eurotech Contact Form.</p>
      `,
    };

    await transporter.sendMail(adminMail);

    // ✅ Thank You mail to user
    const thankYouMail = {
      from: `"Eurotech Support" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Thank you for contacting Eurotech!",
      html: `
        <h3>Hi ${name},</h3>
        <p>Thank you for reaching out to <b>Eurotech</b>. We have received your message:</p>
        <blockquote style="border-left:3px solid #007BFF;padding-left:10px;color:#555;">
          ${message}
        </blockquote>
        <p>Our team will get back to you within 24–48 hours.</p>
        <p>Best regards,<br><b>Eurotech Support Team</b></p>
      `,
    };

    await transporter.sendMail(thankYouMail);

    console.log("✅ Both emails sent successfully");
    res.status(200).json({ message: "Emails sent successfully" });
  } catch (error) {
    console.error("❌ Email error:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});




/////////////////////////////////
// enquiry form route //////////


app.post("/send-enquiry", async (req, res) => {
  const { name, email, phone, description } = req.body;
console.log("enquiry - ",req.body)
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
      to: "eurotech_rkj@yahoo.com", // 👈 replace with your company mail
      subject: "📨 New Enquiry Received",
      html: `
        <h2>New Enquiry from EuroTech Website</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Description:</b> ${description}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
});



app.listen(2000, () => {
  console.log("🚀 Server running on http://localhost:2000");
});