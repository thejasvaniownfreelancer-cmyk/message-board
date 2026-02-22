// src/pages/VisitorPage.js
import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Link } from "react-router-dom";
import "../styles/styles.css";

const VisitorPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selectedPost, setSelectedPost] = useState(null); // ✅ for popup

  useEffect(() => {
    const fetchApprovedPosts = async () => {
      try {
        const q = query(collection(db, "posts"), where("status", "==", "approved"));
        const snapshot = await getDocs(q);
        const postData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setPosts(postData);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedPosts();
  }, []);

  // ✅ Filter logic
  const filteredPosts =
    filter === "all" ? posts : posts.filter((p) => p.category === filter);

  return (
    <div data-aos="fade-up" className="visitor-container">
      {/* ---------- Header ---------- */}
      <div className="visitor-header">
        <h2 className="visitor-title">Approved Posts</h2>
        <Link to="/my-plan" className="my-plan-btn">
          💳 My Plan
        </Link>
      </div>

      {/* ---------- Filter Buttons ---------- */}
      <div className="filter-buttons">
        {["all", "advertisement", "jobs", "news" ,"education","professional_tips"].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* ---------- Post List ---------- */}
      {loading ? (
        <p>Loading posts...</p>
      ) : filteredPosts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <div data-aos="fade-up" className="post-grid">
          {filteredPosts.map((p) => (
            <div key={p.id} className="post-card">
              <h3>{p.title}</h3>
              <p>{p.description.slice(0, 80)}...</p>
              <p className="post-category">
                📂 {p.category?.toUpperCase()}
                <span className="post-date">
                  {p.createdAt?.toDate?.().toLocaleDateString() || ""}
                </span>
              </p>
              <button className="view-btn" onClick={() => setSelectedPost(p)}>
                Show More
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ---------- Popup Modal ---------- */}
      {selectedPost && (
        <div data-aos="fade-up" className="plan-overlay" onClick={() => setSelectedPost(null)}>
          <div
            className="plan-modal"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            <h3>{selectedPost.title}</h3>
            <p>{selectedPost.description}</p>
            {selectedPost.contact && (
              <p>
                📞 <strong>Contact:</strong> {selectedPost.contact}
              </p>
            )}
            <p>
              <strong>Category:</strong>{" "}
              {selectedPost.category?.toUpperCase()}
            </p>
            <button
              className="close-btn"
              onClick={() => setSelectedPost(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitorPage;
