import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

const MyPlan = () => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const visitorId = localStorage.getItem("visitorId");

  useEffect(() => {
    const fetchPlan = async () => {
      if (!visitorId) return;
      try {
        const q = query(collection(db, "subscriptions"), where("userId", "==", visitorId));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          const data = snapshot.docs[0].data();
          setPlan(data);
        }
      } catch (err) {
        console.error("Error fetching plan:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [visitorId]);

  if (loading) {
    return (
      <div className="plan-page">
        <h2>Loading your subscription...</h2>
      </div>
    );
  }

  return (
    <div className="plan-page">
      <h1 className="plan-title">Your Active Plan</h1>

      {plan ? (
        <div className="plan-card active">
          <h2>{plan.plan}</h2>
          <p className="plan-desc">
            {plan.plan === "1 month"
              ? "Perfect for short-term access. Stay updated for 30 days."
              : plan.plan === "6 month"
              ? "Enjoy uninterrupted access for 6 months."
              : "Premium access all year round."}
          </p>

          <div className="plan-details">
            <p><strong>Start Date:</strong> {plan.startDate?.toDate().toLocaleDateString()}</p>
            <p><strong>End Date:</strong> {plan.endDate?.toDate().toLocaleDateString()}</p>
            <p><strong>Status:</strong> {plan.active ? "✅ Active" : "❌ Expired"}</p>
          </div>

          <button className="renew-btn">Renew Plan</button>
        </div>
      ) : (
        <p className="no-plan">No active subscription found.</p>
      )}
      <Link to="/visitor" className="back-btn">← Back to Visitor Page</Link>

    </div>
  );
};

export default MyPlan;
