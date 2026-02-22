// src/pages/SubscriptionManual.js
import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "react-toastify";
//import { useNavigate } from "react-router-dom";
import "../styles/styles.css";

const BANK_DETAILS = {
  accountHolder: "L. Selvaganesan",
  bankName: "HDFC Bank",
  accountNumber: "50100599098801",
  swiftcode: "HDFCINBB",
  ifsc: "HDFC0001104",
  branch: "Tuticorin Branch",
  note: "Please add your email or phone number in the payment remark so we can match your payment.",
};

const SubscriptionManual = () => {
  const visitorId = localStorage.getItem("visitorId");
  //const navigate = useNavigate();

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [transactionId, setTransactionId] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const plans = [
    { name: "1 Month", amount: 200, durationDays: 30 },
    { name: "6 Months", amount: 900, durationDays: 180 },
    { name: "Yearly", amount: 1700, durationDays: 365 },
  ];

  const handlePick = (plan) => {
    setSelectedPlan(plan);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    } catch {
      toast.error("Couldn't copy — please select & copy manually.");
    }
  };

  const handleSubmit = async () => {
    if (!visitorId) {
      toast.error("Please login/register first.");
      return;
    }
    if (!selectedPlan) {
      toast.error("Please choose a plan.");
      return;
    }
    if (!transactionId) {
      toast.error("Please enter your Transaction ID.");
      return;
    }
    if (!agree) {
      toast.error("Please confirm that you completed the transfer.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "subscriptions"), {
        userId: visitorId,
        plan: selectedPlan.name,
        amount: selectedPlan.amount,
        durationDays: selectedPlan.durationDays,
        transactionId, // ✅ store here
        paymentType: "manual_bank",
        status: "pending", // admin will verify
        createdAt: serverTimestamp(),
      });

      toast.success("✅ Payment submitted! Awaiting admin verification.");
      setSelectedPlan(null);
      setTransactionId("");
      setAgree(false);

      //setTimeout(() => navigate("/visitor"), 1200);
    } catch (err) {
      console.error("Subscription submit error:", err);
      toast.error("❌ Failed to submit payment request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="subscription-page">
      <header className="subscription-hero">
        <div>
          <h1>Choose a Plan & Pay via Bank Transfer</h1>
          <p className="lead">
            No online payment gateway — transfer directly to the below account, then paste your transaction ID.
          </p>
        </div>

        <div className="bank-card">
          <h3>Account Details</h3>
          <p><strong>Account Holder:</strong> {BANK_DETAILS.accountHolder}</p>
          <p><strong>Bank:</strong> {BANK_DETAILS.bankName} — {BANK_DETAILS.branch}</p>
          <p>
            <strong>Account No:</strong>{" "}
            <span className="monospace">{BANK_DETAILS.accountNumber}</span>
            <button className="copy-btn" onClick={() => copyToClipboard(BANK_DETAILS.accountNumber)}>Copy</button>
          </p>
          <p>
            <strong>IFSC:</strong>{" "}
            <span className="monospace">{BANK_DETAILS.ifsc}</span>
            <button className="copy-btn" onClick={() => copyToClipboard(BANK_DETAILS.ifsc)}>Copy</button>
          </p>
          <p>
            <strong>SWIFT Code:</strong>{" "}
            <span className="monospace">{BANK_DETAILS.swiftcode}</span>
            <button className="copy-btn" onClick={() => copyToClipboard(BANK_DETAILS.swiftcode)}>Copy</button>
          </p>
          <p className="muted">{BANK_DETAILS.note}</p>
        </div>
      </header>

      <section className="plan-grid">
        {plans.map((p) => (
          <div key={p.name} className={`plan-card ${selectedPlan?.name === p.name ? "selected" : ""}`}>
            <div className="plan-head">
              <h2>{p.name}</h2>
              <div className="price">₹{p.amount}</div>
            </div>
            <p className="plan-desc">
              {p.durationDays} days access — view approved posts and get updates.
            </p>
            <ul className="plan-features">
              <li>✅ Full visitor access</li>
              <li>🌟 Priority content access</li>
              <li>🔁 Renew anytime</li>
            </ul>
            <div className="plan-actions">
              <button className="btn primary" onClick={() => handlePick(p)}>
                Select & Pay
              </button>
            </div>
          </div>
        ))}
      </section>

      <section className="proof-section">
        <h3>After Transfer — Paste Transaction ID</h3>
        <p className="muted">
          After you send the payment, paste your bank / UPI transaction ID below and request activation.
        </p>

        <div className="input-row">
          <label>Transaction ID</label>
          <input
            type="text"
            placeholder="Enter your Transaction / UPI ID"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            required
          />
        </div>

        <div className="confirm-row">
          <label className="checkbox">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            I confirm I transferred ₹{selectedPlan ? selectedPlan.amount : "—"} to the above account.
          </label>
        </div>

        <div className="submit-row">
          <button className="btn primary" onClick={handleSubmit} disabled={loading}>
            {loading ? "Submitting..." : "Submit Payment Request"}
          </button>
          <button className="btn outline" onClick={() => { setSelectedPlan(null); setTransactionId(""); setAgree(false); }}>
            Reset
          </button>
        </div>

        <p className="muted small">
          Admin will verify your payment manually and activate your subscription soon.
        </p>
      </section>
    </div>
  );
};

export default SubscriptionManual;
