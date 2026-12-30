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
      .content { padding-left: 12px !important; padding-right: 12px !important; }
      .body-text { font-size: 10px !important; line-height: 1.6 !important; }
      .heading { font-size: 13px !important; margin: 18px 0 8px 0 !important; }
      .sub-heading { font-size: 13px !important; }
      .body-heading { font-size: 13px !important; }
      .header-title { font-size: 22px !important; }
      .header-subtitle { font-size: 10px !important; }
      .footer-text { font-size: 10px !important; }
      .footer-link { font-size: 11px !important; }
      table th, table td { font-size: 13px !important; padding: 8px 4px !important; }
      .order-id-box { font-size: 14px !important; padding: 10px !important; }
      .btn { display: block !important; width: 100% !important; padding: 10px 16px !important; font-size: 14px !important; box-sizing: border-box !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f6f0e7; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-text-size-adjust: 100%;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f6f0e7; padding: 20px 10px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; max-width: 600px; border: 1px solid #ece2d2;">

        <tr><td style="background-color: #6f2638; padding: 30px 20px; text-align: center;">
          <h1 class="header-title" style="color: #c9a24d; font-family: Georgia, serif; font-size: 26px; margin: 0; letter-spacing: 2px;">AH COLLECTION</h1>
          <p class="header-subtitle" style="color: #f6f0e7; font-size: 12px; margin: 8px 0 0 0; text-transform: uppercase; letter-spacing: 3px;">Ladies Fashion Boutique</p>
        </td></tr>

        <tr><td class="content" style="padding: 30px;">${content}</td></tr>

        <tr><td style="background-color: #561c2b; padding: 25px 20px; text-align: center;">
          <p class="footer-text" style="color: #f6f0e7; font-size: 14px; margin: 0 0 10px 0;">If you have any questions, feel free to contact us:</p>
          <p class="footer-link" style="color: #c9a24d; font-size: 15px; margin: 0 0 5px 0;">Phone: ${STORE_PHONE}</p>
          <p class="footer-link" style="color: #c9a24d; font-size: 15px; margin: 0;">Email: <a href="mailto:${STORE_EMAIL}" style="color: #c9a24d; text-decoration: underline;">${STORE_EMAIL}</a></p>
          <p class="footer-text" style="color: #f6f0e7; font-size: 12px; margin: 20px 0 0 0; opacity: 0.6;">&copy; ${new Date().getFullYear()} ${STORE_NAME}. All Rights Reserved.</p>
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
const addressStyle = "color: #2a1a1d; font-size: 15px; line-height: 1.6; margin: 0 0 10px 0; text-decoration: none;";

// 1. Order Confirmation Email (Customer)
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

    const fullAddress = `${esc(address.street)}, ${esc(address.city)}, ${esc(address.state)} ${esc(address.postalCode)}, ${esc(address.country)}`;

    const itemsHtml = orderDetails.items
      .map(
        (item) => `
          <strong>Product:</strong> ${esc(item.name)}<br>
          <strong>Quantity:</strong> ${item.quantity}<br>
          <strong>Total:</strong> Rs ${item.price.toLocaleString()}<br><br>
        `
      )
      .join("");

    const content = `
      <h2 class="body-heading" style="color: #6f2638; font-family: Georgia, serif; font-size: 22px; margin: 0 0 15px 0;">Thank You for Your Order</h2>
      <p class="body-text" style="${textStyle}">Dear <strong>${esc(customerName)}</strong>,</p>
      <p class="body-text" style="${textStyle}">We have received your order successfully. Our team is processing it and will dispatch it shortly.</p>

      <p class="order-id-box" style="background-color: #f6f0e7; border: 1px solid #ece2d2; border-radius: 6px; padding: 12px 15px; color: #6f2638; font-size: 15px; font-weight: bold;">
        Order ID: <span style="color: #a8832f;">#${shortId}</span>
      </p>

      <h3 class="heading" style="${headingStyle}">Order Details</h3>
      <p class="body-text" style="${textStyle}">
        ${itemsHtml}
        <strong>Grand Total:</strong> Rs ${orderDetails.totalAmount.toLocaleString()}
      </p>

      <h3 class="heading" style="${headingStyle}">Shipping Address</h3>
      <p class="body-text" style="${addressStyle}">${fullAddress}</p>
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
      <h2 class="body-heading" style="color: #6f2638; font-family: Georgia, serif; font-size: 22px; margin: 0 0 15px 0;">Password Reset Request</h2>
      <p class="body-text" style="${textStyle}">You requested to reset your password. Click the button below to set a new password:</p>
      <div style="text-align: center; margin: 25px 0;">
        <a class="btn" href="${esc(resetUrl)}" style="display: inline-block; padding: 12px 24px; background-color: #6f2638; color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: 600;">Reset Password</a>
      </div>
      <p class="body-text" style="font-size: 14px; color: #666666; line-height: 1.6;">This link will expire in 15 minutes.</p>
      <p class="body-text" style="font-size: 14px; color: #666666; line-height: 1.6;">If you didn't request this, please ignore this email.</p>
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

// 3. Admin Order Notification Email (NEW FEATURE)
export async function sendAdminOrderNotification(
  orderDetails: {
    orderId: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    items: any[];
    totalAmount: number;
    shippingAddress: any;
    paymentMethod: string;
  }
) {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
    if (!adminEmail) {
      console.log("⚠️ No ADMIN_EMAIL set, skipping admin notification");
      return;
    }

    const shortId = orderDetails.orderId.slice(-6).toUpperCase();
    const address = orderDetails.shippingAddress;

    const fullAddress = `${esc(address.street)}, ${esc(address.city)}, ${esc(address.state)} ${esc(address.postalCode)}, ${esc(address.country)}`;

    const itemsHtml = orderDetails.items
      .map(
        (item) => `
          <strong>Product:</strong> ${esc(item.name)}<br>
          <strong>Quantity:</strong> ${item.quantity}<br>
          <strong>Total:</strong> Rs ${item.price.toLocaleString()}<br><br>
        `
      )
      .join("");

    const content = `
      <h2 class="body-heading" style="color: #6f2638; font-family: Georgia, serif; font-size: 22px; margin: 0 0 15px 0;">🎉 New Order Received</h2>
      <p class="body-text" style="${textStyle}">A new order has been placed on your store. Please review and process it.</p>

      <p class="order-id-box" style="background-color: #f6f0e7; border: 1px solid #ece2d2; border-radius: 6px; padding: 12px 15px; color: #6f2638; font-size: 15px; font-weight: bold;">
        Order ID: <span style="color: #a8832f;">#${shortId}</span>
      </p>

      <h3 class="heading" style="${headingStyle}">Customer Details</h3>
      <p class="body-text" style="${textStyle}">
        <strong>Name:</strong> ${esc(orderDetails.customerName)}<br>
        <strong>Email:</strong> ${esc(orderDetails.customerEmail)}<br>
        <strong>Phone:</strong> ${esc(orderDetails.customerPhone)}
      </p>

      <h3 class="heading" style="${headingStyle}">Order Details</h3>
      <p class="body-text" style="${textStyle}">
        ${itemsHtml}
        <strong>Grand Total:</strong> Rs ${orderDetails.totalAmount.toLocaleString()}
      </p>

      <h3 class="heading" style="${headingStyle}">Shipping Address</h3>
      <p class="body-text" style="${addressStyle}">${fullAddress}</p>
      <p class="body-text" style="${textStyle}"><strong>Payment Method:</strong> ${esc(orderDetails.paymentMethod)}</p>

      <div style="text-align: center; margin: 25px 0;">
        <a class="btn" href="${esc(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000")}/admin/orders" style="display: inline-block; padding: 12px 24px; background-color: #6f2638; color: #ffffff; text-decoration: none; border-radius: 5px; font-weight: 600;">View in Admin Panel</a>
      </div>
    `;

    await sendEmail({
      to: adminEmail,
      subject: `🔔 New Order Received - #${shortId}`,
      html: emailLayout(content),
    });

    console.log("✅ Admin order notification sent to:", adminEmail);
  } catch (error) {
    console.error("❌ Failed to send admin order notification:", error);
  }
}