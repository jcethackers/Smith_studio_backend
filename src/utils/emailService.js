const nodemailer = require('nodemailer');

const sendBookingEmails = async (bookingData) => {
  try {
    console.log("Attempting to connect to Gmail on Port 465 (SSL)...");

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,               // <--- CHANGE: Switching to SSL port
      secure: true,            // <--- CHANGE: Must be TRUE for port 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      // Keep these settings to help connection stability
      family: 4,               
      logger: true,
      debug: true
    });

    // 1. Email to User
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
          <br>
          <p>We will contact you shortly to finalize details.</p>
          <p>Best Regards,<br>Smith Studio Team</p>
        </div>
      `
    };

    // 2. Email to Admin
    const adminMailOptions = {
      from: `"Smith Studio System" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `NEW BOOKING: ${bookingData.service} - ${bookingData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>New Booking Alert 🔔</h2>
          <p><strong>Client:</strong> ${bookingData.name}</p>
          <p><strong>Service:</strong> ${bookingData.service}</p>
          <p><strong>Date:</strong> ${bookingData.date}</p>
          <p><strong>Phone:</strong> ${bookingData.phone}</p>
          <p><strong>Details:</strong> ${bookingData.details}</p>
        </div>
      `
    };

    await transporter.sendMail(userMailOptions);
    await transporter.sendMail(adminMailOptions);
    console.log("✅ Emails sent successfully!");

  } catch (error) {
    // This ensures your Booking is saved even if email fails
    console.error("❌ Email Failed (Port 465), but Booking Saved:", error.message);
  }
};

module.exports = { sendBookingEmails };