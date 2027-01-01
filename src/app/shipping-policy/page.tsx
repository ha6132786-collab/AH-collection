import { PolicyPage } from "@/components/layout/PageShell";

export default function ShippingPolicyPage() {
  return (
    <PolicyPage title="Shipping Policy" text="Learn about our delivery times, charges, and shipping procedures across Pakistan.">
      <h2>1. Delivery Timeframe</h2>
      <p>We process and dispatch all orders within <strong>24 to 48 hours</strong> (excluding Sundays and public holidays). Once dispatched, the standard delivery time is:</p>
      <ul>
        <li><strong>Major Cities (Lahore, Karachi, Islamabad, Faisalabad):</strong> 2-3 Working Days</li>
        <li><strong>Other Cities and Rural Areas:</strong> 3-5 Working Days</li>
      </ul>
      <h2>2. Shipping Charges</h2>
      <p>We are pleased to offer <strong>Free Shipping</strong> on all orders nationwide. There are no hidden delivery charges.</p>
      <h2>3. Cash on Delivery (COD)</h2>
      <p>We offer Cash on Delivery all across Pakistan. You can inspect your package upon arrival and pay the courier agent in cash before accepting the parcel.</p>
      <h2>4. Order Tracking</h2>
      <p>Once your order is dispatched, you will receive a tracking number via SMS or WhatsApp. You can use this number on our courier partner’s website (TCS/Leopards) to track your package.</p>
      <h2>5. Incorrect Address</h2>
      <p>Please ensure your shipping address and phone number are correct. We are not responsible for delays or lost packages due to incorrect information provided by the customer.</p>
    </PolicyPage>
  );
}