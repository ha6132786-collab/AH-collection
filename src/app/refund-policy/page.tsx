import { PolicyPage } from "@/components/layout/PageShell";

export default function RefundPolicyPage() {
  return (
    <PolicyPage title="Refund & Return Policy" text="Understand our policy regarding returns, exchanges, and refunds for your orders.">
      <h2>1. Return Policy</h2>
      <p>At AH Collection, customer satisfaction is our priority. We accept returns or exchanges only in the following cases:</p>
      <ul>
        <li>The product received is damaged or defective.</li>
        <li>The wrong product or size was delivered.</li>
      </ul>
      <p><strong>Note:</strong> For unstitched fabrics, returns are only accepted if the fabric is unused, uncut, and in its original packaging.</p>
      <h2>2. Timeframe for Returns</h2>
      <p>You must notify us within <strong>48 hours</strong> of receiving your order...</p>
      <h2>3. Refunds</h2>
      <p>Once your return is received and inspected, we will notify you of the approval or rejection...</p>
      <h2>4. Non-Returnable Items</h2>
      <p>Items that have been cut, stitched, washed, or altered cannot be returned or exchanged...</p>
      <h2>5. Shipping Costs for Returns</h2>
      <p>If the return is due to our error (damaged/wrong item), we will bear the shipping cost...</p>
    </PolicyPage>
  );
}