// src/pages/AdminSubscriptions.js
import React, { useEffect, useState } from "react";
import { db } from "../firebase";

import {
  collection,
  getDocs,
  updateDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { toast } from "react-toastify";

const AdminSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all subscriptions
  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const q = query(collection(db, "subscriptions"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        setSubscriptions(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error fetching subscriptions:", error);
        toast.error("Failed to load subscriptions");
      } finally {
        setLoading(false);
      }
    };
    fetchSubscriptions();
  }, []);

  // Update subscription status
  const handleStatusChange = async (id, status) => {
    try {
      await updateDoc(doc(db, "subscriptions", id), { status });
      toast.success(`Subscription marked as ${status}`);
      setSubscriptions((prev) =>
        prev.map((sub) => (sub.id === id ? { ...sub, status } : sub))
      );
    } catch (error) {
      toast.error("Failed to update status");
      console.error(error);
    }
  };

  if (loading) return <p>Loading subscriptions...</p>;

  return (
    <div className="admin-page">
      <h2>Manage Visitor Subscriptions</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Visitor ID</th>
            <th>Plan</th>
            <th>Amount</th>
            <th>Payment Type</th>
            <th>Receipt</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {subscriptions.map((sub) => (
            <tr key={sub.id}>
              <td>{sub.userId}</td>
              <td>{sub.plan}</td>
              <td>₹{sub.amount}</td>
              <td>{sub.paymentType}</td>
              <td>
                {sub.receiptUrl ? (
                  <a href={sub.receiptUrl} target="_blank" rel="noreferrer">
                    View
                  </a>
                ) : (
                  "No proof"
                )}
              </td>
              <td>
                <span
                  className={`status-badge ${
                    sub.status === "active"
                      ? "active"
                      : sub.status === "rejected"
                      ? "rejected"
                      : "pending"
                  }`}
                >
                  {sub.status}
                </span>
              </td>
              <td>
                <button
                  className="approve-btn"
                  onClick={() => handleStatusChange(sub.id, "active")}
                >
                  ✅ Activate
                </button>
                <button
                  className="reject-btn"
                  onClick={() => handleStatusChange(sub.id, "rejected")}
                >
                  ❌ Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminSubscriptions;
