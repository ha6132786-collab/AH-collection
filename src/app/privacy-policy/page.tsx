import { PolicyPage } from "@/components/layout/PageShell";

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy Policy" text="Your privacy is important to us. Learn how we collect, use, and protect your personal information.">
      <h2>1. Information We Collect</h2>
      <p>When you visit AH Collection and place an order, we collect certain information to process your purchase. This includes your name, email address, phone number, shipping address, and payment details (for Cash on Delivery, no financial data is stored online).</p>
      <h2>2. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Process and fulfill your orders (including Cash on Delivery orders).</li>
        <li>Communicate with you regarding your order status via WhatsApp, SMS, or phone call.</li>
        <li>Improve our website, product offerings, and customer service.</li>
        <li>Send promotional offers (only if you have opted in).</li>
      </ul>
      <h2>3. Sharing Your Information</h2>
      <p>We do not sell, trade, or rent your personal information to third parties. We may share your address with our courier partners (like TCS, Leopards) solely for the purpose of delivering your order.</p>
      <h2>4. Security</h2>
      <p>We take reasonable precautions to protect your personal information. However, no method of transmission over the Internet is 100% secure.</p>
      <h2>5. Contact Us</h2>
      <p>If you have any questions about this Privacy Policy, please contact us at <strong>0303 0149250</strong> or email us at <strong>ha6132786@gmail.com</strong>.</p>
    </PolicyPage>
  );
}