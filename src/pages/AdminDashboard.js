import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { Link } from "react-router-dom";
const AdminDashboard = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "posts"), snapshot => {
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, []);

  const handleApprove = async (id) => {
    await updateDoc(doc(db, "posts", id), { status: "approved" });
  };

  const handleReject = async (id) => {
    await updateDoc(doc(db, "posts", id), { status: "rejected" });
  };
  

  return (
    
    <div style={{ padding: "100px" }}> 
      <h2>Admin Dashboard</h2>
      <div className="admin-buttons">
      <Link to="/admin-subscriptions" className="admin-link">
  🧾 Subscription Requests
</Link></div>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        
        <tbody>
          {posts.map(p => (
            <tr key={p.id}>
              <td>{p.category}</td>
              <td>{p.title}</td>
              <td>{p.description}</td>
              <td>{p.status}</td>
              <td>
                {p.status === "pending" && (
                  <>
                    <button onClick={() => handleApprove(p.id)}>Approve</button>
                    <button onClick={() => handleReject(p.id)}>Reject</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
