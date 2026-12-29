import nodemailer from "nodemailer";

const STORE_NAME = "AH Collection";
const STORE_PHONE = "0303 0149250";
const STORE_EMAIL = "ha6132786@gmail.com";

// Gmail se email bhejne ka helper (EMAIL_PASS = Gmail App Password)
async function sendEmail(payload: { to: string; subject: string; html: string }) {
  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error("EMAIL_USER ya EMAIL_PASS .env.local mein missing hai");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  });

  return transporter.sendMail({
    from: `"${STORE_NAME}" <${EMAIL_USER}>`,
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
  });
}

// User input ko HTML mein safe banata hai
const esc = (value: unknown) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Har email ka common layout (header + footer)
const emailLayout = (content: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    @media only screen and (max-width: 480px) {
      .content { padding-left: 16px !important; padding-right: 16px !important; }
      .body-text { font-size: 16px !important; line-height: 1.7 !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f6f0e7; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-text-size-adjust: 100%;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f6f0e7; padding: 20px 10px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; max-width: 600px; border: 1px solid #ece2d2;">

        <tr><td style="background-color: #6f2638; padding: 30px 20px; text-align: center;">
          <h1 style="color: #c9a24d; font-family: Georgia, serif; font-size: 26px; margin: 0; letter-spacing: 2px;">AH COLLECTION</h1>
          <p style="color: #f6f0e7; font-size: 12px; margin: 8px 0 0 0; text-transform: uppercase; letter-spacing: 3px;">Ladies Fashion Boutique</p>
        </td></tr>

        <tr><td class="content" style="padding: 30px;">${content}</td></tr>

        <tr><td style="background-color: #561c2b; padding: 25px 20px; text-align: center;">
          <p style="color: #f6f0e7; font-size: 14px; margin: 0 0 10px 0;">If you have any questions, feel free to contact us:</p>
          <p style="color: #c9a24d; font-size: 15px; margin: 0 0 5px 0;">Phone: ${STORE_PHONE}</p>
          <p style="color: #c9a24d; font-size: 15px; margin: 0;">Email: <a href="mailto:${STORE_EMAIL}" style="color: #c9a24d; text-decoration: underline;">${STORE_EMAIL}</a></p>
          <p style="color: #f6f0e7; font-size: 12px; margin: 20px 0 0 0; opacity: 0.6;">&copy; ${new Date().getFullYear()} ${STORE_NAME}. All Rights Reserved.</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
`;

const headingStyle =
  "color: #6f2638; font-family: Georgia, serif; font-size: 18px; margin: 25px 0 12px 0; border-bottom: 2px solid #c9a24d; padding-bottom: 8px;";
const textStyle = "color: #2a1a1d; font-size: 15px; line-height: 1.6; margin: 0 0 10px 0;";
const cellStyle = "padding: 12px 8px; border-bottom: 1px solid #ece2d2; color: #2a1a1d; font-size: 14px;";
const headCellStyle = "color: #ffffff; padding: 12px 8px; font-size: 12px; text-transform: uppercase;";

// 1. Order Confirmation Email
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
  try {
    const shortId = orderDetails.orderId.slice(-6).toUpperCase();
    const address = orderDetails.shippingAddress;

    const itemsHtml = orderDetails.items
      .map(
        (item) => `
          <tr>
            <td style="${cellStyle} line-height: 1.5;">${esc(item.name)}</td>
            <td style="${cellStyle} text-align: center; white-space: nowrap;">${item.quantity}</td>
            <td style="${cellStyle} text-align: right; white-space: nowrap;">Rs ${item.price.toLocaleString()}</td>
          </tr>
        `
      )
      .join("");

    const content = `
      <h2 style="color: #6f2638; font-family: Georgia, serif; font-size: 22px; margin: 0 0 15px 0;">Thank You for Your Order</h2>
      <p class="body-text" style="${textStyle}">Dear <strong>${esc(customerName)}</strong>,</p>
      <p class="body-text" style="${textStyle}">We have received your order successfully. Our team is processing it and will dispatch it shortly.</p>

      <p style="background-color: #f6f0e7; border: 1px solid #ece2d2; border-radius: 6px; padding: 12px 15px; color: #6f2638; font-size: 15px; font-weight: bold;">
        Order ID: <span style="color: #a8832f;">#${shortId}</span>
      </p>

      <h3 style="${headingStyle}">Order Details</h3>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
        <thead>
          <tr style="background-color: #6f2638;">
            <th style="${headCellStyle} text-align: left;">Item</th>
            <th style="${headCellStyle} text-align: center;">Qty</th>
            <th style="${headCellStyle} text-align: right;">Price</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="2" style="padding: 15px 8px; text-align: right; font-weight: bold; color: #6f2638; font-size: 16px;">Total:</td>
            <td style="padding: 15px 8px; text-align: right; font-weight: bold; color: #6f2638; font-size: 16px; white-space: nowrap;">Rs ${orderDetails.totalAmount.toLocaleString()}</td>
          </tr>
        </tfoot>
      </table>

      <h3 style="${headingStyle}">Shipping Address</h3>
      <p class="body-text" style="${textStyle}">
        ${esc(address.street)},<br>
        ${esc(address.city)}, ${esc(address.state)} ${esc(address.postalCode)},<br>
        ${esc(address.country)}
      </p>
      <p class="body-text" style="${textStyle}"><strong>Payment Method:</strong> ${esc(orderDetails.paymentMethod)}</p>
    `;

    await sendEmail({
      to: customerEmail,
      subject: `Order Confirmation - #${shortId}`,
      html: emailLayout(content),
    });

    console.log("✅ Order confirmation email sent to:", customerEmail);
  } catch (error) {
    console.error("❌ Failed to send order email:", error);
  }
}

// 2. Forgot Password Email
export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  console.log("📧 [MAILER] sendPasswordResetEmail called for:", email);
  try {
    const content = `
      <h2 style="color: #6f2638; font-family: Georgia, serif; font-size: 22px; margin: 0 0 15px 0;">Password Reset Request</h2>
      <p class="body-text" style="${textStyle}">You requested to reset your password. Click the button below to set a new password:</p>
      <div style="text-align: center; margin: 25px 0;">
        <a href="${esc(resetUrl)}" style="display: inline-block; padding: 12px 24px; background-color: #6f2638; color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: 600;">Reset Password</a>
      </div>
      <p style="font-size: 14px; color: #666666; line-height: 1.6;">This link will expire in 15 minutes.</p>
      <p style="font-size: 14px; color: #666666; line-height: 1.6;">If you didn't request this, please ignore this email.</p>
    `;

    await sendEmail({
      to: email,
      subject: `Password Reset Request - ${STORE_NAME}`,
      html: emailLayout(content),
    });

    console.log("✅ Password reset email sent successfully to:", email);
  } catch (error) {
    console.error("❌ Failed to send password reset email:", error);
  }
}