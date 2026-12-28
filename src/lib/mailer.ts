import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendOrderConfirmationEmail(
  customerEmail: string,
  customerName: string,
  orderDetails: {
    orderId: string;
    items: any[];
    totalAmount: number;
    shippingAddress: any;
    paymentMethod: string;
  }
) {
  // ... (aapka HTML template wala code)
}

export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  console.log("📧 [MAILER] sendPasswordResetEmail function called for:", email);
  console.log("📧 [MAILER] EMAIL_USER:", process.env.EMAIL_USER);
  console.log("📧 [MAILER] EMAIL_PASS is set:", process.env.EMAIL_PASS ? "YES" : "NO");
  
  try {
    const mailOptions = {
      from: `"AH Collection" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Password Reset Request - AH Collection",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f6f0e7;">
          <div style="background-color: #6f2638; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: #c9a24d; font-family: Georgia, serif; font-size: 24px; margin: 0;">AH COLLECTION</h1>
          </div>
          <div style="background-color: #ffffff; padding: 30px; border-radius: 0 0 8px 8px;">
            <h2 style="color: #6f2638;">Password Reset Request</h2>
            <p>You requested to reset your password. Click the link below to set a new password:</p>
            <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #6f2638; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">Reset Password</a>
            <p style="font-size: 14px; color: #666;">This link will expire in 15 minutes.</p>
            <p style="font-size: 14px; color: #666;">If you didn't request this, please ignore this email.</p>
            <p style="color: #6f2638; font-weight: bold;">- AH Collection </p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ [MAILER] Password reset email sent successfully. Message ID:", info.messageId);
  } catch (error) {
    console.error("❌ [MAILER] Failed to send password reset email:", error);
  }
}