// src/pages/Subscription.js
import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "react-toastify";
import "../styles/styles.css";
import { useNavigate } from "react-router-dom";

const SubscriptionPlans = () => {
  const visitorId = localStorage.getItem("visitorId");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const navigate = useNavigate(); // ✅ for navigation

  // ✅ Confirm payment & redirect
  const confirmPayment = async () => {
    if (!visitorId || !selectedPlan) return;
    try {
      await addDoc(collection(db, "subscriptions"), {
        userId: visitorId,
        plan: selectedPlan.name,
        duration: selectedPlan.duration,
        startDate: serverTimestamp(),
        active: false, // Mark as pending until proof uploaded
      });

      toast.success(`✅ ${selectedPlan.name} plan selected! Proceed to payment.`);

      // ✅ Redirect to Manual Payment page after a short delay
      setTimeout(() => {
        navigate("/subscription-manual");
      }, 1000);
    } catch (error) {
      toast.error("❌ Failed to save subscription.");
      console.error(error);
    }
  };

  // Handle plan selection
  const handleSubscribe = (name, duration, price) => {
    if (!visitorId) {
      toast.error("Please log in first!");
      return;
    }
    setSelectedPlan({ name, duration, price });
    setShowPayment(true);
  };

  return (
    <div data-aos="fade-up" className="subscription-container">
      <h1>
        Choose your <span>plan</span>
      </h1>

      <div className="plan-cards">
        {/* ===== 1 Month Plan ===== */}
        <div className="plan-card">
          <h2>1 Month</h2>
          <p>Perfect for beginners who want to explore our platform.</p>
          <ul>
            <li>✅ Full visitor access</li>
            <li>✅ Post viewing & reactions</li>
            <li>✅ Email updates</li>
            <li>✅ Renewable anytime</li>
          </ul>
          <button onClick={() => handleSubscribe("1 Month", 30, 200)}>
            ₹200
          </button>
        </div>

        {/* ===== 6 Month Plan ===== */}
        <div className="plan-card highlight">
          <h2>6 Months</h2>
          <p>For regular users who want to stay connected long-term.</p>
          <ul>
            <li>🌟 Priority content access</li>
            <li>🌟 No renewal reminders</li>
            <li>🌟 Early feature access</li>
            <li>🌟 Discounted renewals</li>
          </ul>
          <button onClick={() => handleSubscribe("6 Months", 180, 900)}>
            ₹900
          </button>
        </div>

        {/* ===== 1 Year Plan ===== */}
        <div className="plan-card">
          <h2>Yearly</h2>
          <p>The best value for passionate members.</p>
          <ul>
            <li>🔥 All premium benefits</li>
            <li>🔥 Early access to updates</li>
            <li>🔥 Free renewal reminders</li>
            <li>🔥 Save over 35%</li>
          </ul>
          <button onClick={() => handleSubscribe("Yearly", 365, 1700)}>
            ₹1700
          </button>
        </div>
      </div>

      {/* ===== Payment Modal ===== */}
      {showPayment && selectedPlan && (
        <div data-aos="fade-up" className="payment-overlay" onClick={() => setShowPayment(false)}>
          <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Payment</h3>
            <p><strong>Plan:</strong> {selectedPlan.name}</p>
            <p><strong>Price:</strong> ₹{selectedPlan.price}</p>
            <p><strong>Duration:</strong> {selectedPlan.duration} days</p>

            <div className="payment-actions">
              <button className="confirm-btn" onClick={confirmPayment}>
                ✅ Pay Now
              </button>
              <button className="cancel-btn" onClick={() => setShowPayment(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionPlans;
