const nodemailer = require("nodemailer");

exports.sendContactMail = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // ================= VALIDATION =================
    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Name is required",
      });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    if (!subject || !subject.trim()) {
      return res.status(400).json({
        message: "Subject is required",
      });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Message is required",
      });
    }

    if (message.trim().length < 10) {
      return res.status(400).json({
        message: "Message should be at least 10 characters",
      });
    }

    // ================= MAIL CONFIG =================
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL, // same OTP email
        pass: process.env.EMAIL_PASSWORD // same OTP app password
      },
    });

    // ================= SEND TO ADMIN =================
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: process.env.EMAIL,
      subject: `WorkSphere Contact: ${subject}`,
      html: `
        <h2>New Contact Message</h2>

        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Subject:</b> ${subject}</p>

        <p><b>Message:</b></p>
        <p>${message}</p>
      `,
    });

    // ================= AUTO REPLY =================
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "We received your message - WorkSphere",
      html: `
        <h2>Hello ${name},</h2>

        <p>Thank you for contacting WorkSphere.</p>

        <p>We have received your message and our team will get back to you soon.</p>

        <p><b>Your message:</b></p>
        <p>${message}</p>

        <br/>

        <p>Regards,</p>
        <p><b>WorkSphere Team</b></p>
      `,
    });

    res.json({
      message: "Message sent successfully",
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Failed to send message",
    });
  }
};