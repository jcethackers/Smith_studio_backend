const nodemailer = require('nodemailer');

const sendBookingEmails = async (bookingData) => {
  try {
    // UPDATED TRANSPORTER: Uses Port 587 to avoid Render blocking
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // Must be false for port 587
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      tls: {
        rejectUnauthorized: false // Helps prevent SSL errors on cloud servers
      }
    });

    // 1. Email to User (Confirmation)
    const userMailOptions = {
      from: `"Smith Studio" <${process.env.EMAIL_USER}>`,
      to: bookingData.email,
      subject: 'Booking Received - Smith Studio',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #d4af37;">Booking Confirmation</h2>
          <p>Hi ${bookingData.name},</p>
          <p>We have received your booking request for <strong>${bookingData.service}</strong>.</p>
          <p><strong>Date:</strong> ${bookingData.date}</p>
          <p><strong>Location:</strong> ${bookingData.location}</p>
          <br>
          <p>We will review your request and contact you at this email or via phone (${bookingData.phone}) shortly to finalize details.</p>
          <p>Best Regards,<br>Smith Studio Team</p>
        </div>
      `
    };

    // 2. Email to Admin (Notification)
    const adminMailOptions = {
      from: `"Smith Studio System" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL, // Your email
      subject: `NEW BOOKING: ${bookingData.service} - ${bookingData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>New Booking Alert 🔔</h2>
          <ul>
            <li><strong>Client:</strong> ${bookingData.name}</li>
            <li><strong>Service:</strong> ${bookingData.service}</li>
            <li><strong>Date:</strong> ${bookingData.date}</li>
            <li><strong>Phone:</strong> ${bookingData.phone}</li>
            <li><strong>Email:</strong> ${bookingData.email}</li>
            <li><strong>Location:</strong> ${bookingData.location}</li>
            <li><strong>Details:</strong> ${bookingData.details}</li>
          </ul>
        </div>
      `
    };

    // Send both emails
    await transporter.sendMail(userMailOptions);
    await transporter.sendMail(adminMailOptions);
    console.log("✅ Emails sent successfully.");

  } catch (error) {
    console.error("❌ Email Error:", error.message);
    // We don't throw error here to ensure the booking is still saved even if email fails
  }
};

module.exports = { sendBookingEmails };