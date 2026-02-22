import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

const ActiveSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Convert Firestore Timestamp → readable date
  const formatDate = (timestamp) => {
    if (!timestamp) return "N/A";
    const date =
      timestamp.seconds
        ? new Date(timestamp.seconds * 1000)
        : new Date(timestamp);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "subscriptions"));
        const subs = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSubscriptions(subs);
      } catch (error) {
        console.error("Error fetching subscriptions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptions();
  }, []);

  return (
    <div className="subscription-container">
      <h2 className="subscription-title">Active Subscriptions</h2>
      {loading ? (
        <p>Loading subscriptions...</p>
      ) : subscriptions.length === 0 ? (
        <p>No active subscriptions found.</p>
      ) : (
        <div className="subscription-grid">
          {subscriptions.map((sub) => (
            <div key={sub.id} className="subscription-card">
              <h3>{sub.planName || "Unnamed Plan"}</h3>
              <p><strong>Duration:</strong> {sub.duration}</p>
              <p><strong>Status:</strong> {sub.status}</p>
              <p><strong>Start Date:</strong> {formatDate(sub.startDate)}</p>
              <p><strong>End Date:</strong> {formatDate(sub.endDate)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActiveSubscriptions;
