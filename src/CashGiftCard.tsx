import React, { useMemo, useState } from "react";
import type { WeddingRegistryProps } from './WeddingRegistry';

export function CashGiftCard({
  coupleNames = "Ammar & Maram",
  venmoHandle = "Ammar-Maram",
  paypalHandle = "ammarandmaram",
  zelleEmail = "gifts@ammar-and-maram.com",
}: WeddingRegistryProps) {
  const [amount, setAmount] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const parsedAmount = useMemo(() => {
    const n = parseFloat(amount);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : undefined;
  }, [amount]);

  const venmoLink = useMemo(() => {
    if (parsedAmount) {
      const note = encodeURIComponent("Gift for " + coupleNames);
      return `https://venmo.com/?txn=pay&recipients=${venmoHandle}&amount=${parsedAmount}&note=${note}`;
    }
    return `https://venmo.com/${venmoHandle}`;
  }, [parsedAmount, venmoHandle, coupleNames]);

  const paypalLink = useMemo(() => {
    if (parsedAmount) return `https://www.paypal.com/paypalme/${paypalHandle}/${parsedAmount}`;
    return `https://www.paypal.com/paypalme/${paypalHandle}`;
  }, [parsedAmount, paypalHandle]);

  const copyDetails = async () => {
    const lines = [
      "Registry cash details:",
      `• Venmo: @${venmoHandle}`,
      `• PayPal: paypal.me/${paypalHandle}`,
      zelleEmail ? `• Zelle (email): ${zelleEmail}` : undefined,
    ].filter(Boolean) as string[];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      alert(lines.join("\n"));
    }
  };

  return (
    <article className="card" id="cash">
      <h2>Cash Gift</h2>
      <p>Help us kick‑start our life together. Any amount means a lot to us!</p>
      <div className="field">
        <label htmlFor="amount">Amount (USD)</label>
        <input
          id="amount"
          className="input"
          type="number"
          inputMode="decimal"
          placeholder="e.g., 100"
          min={1}
          step={1}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <div className="row" role="group" aria-label="Quick amounts">
        {[50, 100, 250, 500].map((v) => (
          <button key={v} className="btn outline" onClick={() => setAmount(String(v))}>${v}</button>
        ))}
      </div>
      <div className="row" role="group" aria-label="Payment buttons">
        <a className="btn" href={venmoLink} target="_blank" rel="noopener">Send via Venmo</a>
        <a className="btn muted" href={paypalLink} target="_blank" rel="noopener">Send via PayPal</a>
        <button className="btn outline" onClick={copyDetails}>{copied ? "Copied!" : "Copy details"}</button>
      </div>
      <div className="sub" style={{fontSize:13}}>
        You can also send to <strong>@{venmoHandle}</strong> on Venmo{zelleEmail ? ` or ${zelleEmail} via Zelle` : ""}.
      </div>
    </article>
  );
}