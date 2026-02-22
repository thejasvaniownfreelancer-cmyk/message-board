import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const PaymentPage = () => {
  const navigate = useNavigate();
  const query = new URLSearchParams(useLocation().search);
  const plan = query.get("plan");
  const price = query.get("price");
  const duration = query.get("duration");
  const visitorId = localStorage.getItem("visitorId");

  const handlePayment = async () => {
    try {
      // 💳 (Simulate successful payment)
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + Number(duration));

      await addDoc(collection(db, "subscriptions"), {
        userId: visitorId,
        plan,
        price,
        startDate,
        endDate,
        active: true,
        createdAt: serverTimestamp(),
      });

      alert("✅ Payment Successful! Subscription Activated.");
      navigate("/visitor");
    } catch (error) {
      console.error("Payment error:", error);
      alert("❌ Payment failed. Try again.");
    }
  };

  return (
    <div className="payment-container">
      <h2>Confirm Your Payment</h2>
      <div className="payment-box">
        <p><strong>Plan:</strong> {plan}</p>
        <p><strong>Price:</strong> ₹{price}</p>
        <p><strong>Duration:</strong> {duration} days</p>
        <button onClick={handlePayment}>Proceed to Pay</button>
      </div>
    </div>
  );
};

export default PaymentPage;
