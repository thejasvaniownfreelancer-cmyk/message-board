// src/pages/CustomerForm.js
import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "react-toastify";

const CustomerForm = () => {
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    contact: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "posts"), {
        category: formData.category,
        title: formData.title,
        description: formData.description,
        contact: formData.contact,
        imageUrl: null, // no image upload now
        status: "pending",
        createdAt: serverTimestamp(),
      });

      toast.success("✅ Post submitted successfully! Waiting for admin approval.", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
      });

      // Reset form
      setFormData({
        category: "",
        title: "",
        description: "",
        contact: "",
      });
    } catch (err) {
      console.error("❌ Error submitting post:", err);
      toast.error("❌ Something went wrong. Try again!", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form data-aos="fade-up" className="customer-form" onSubmit={handleSubmit}>
      <h3>Submit Your Post</h3>

      <label>Category:</label>
      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        required
      >
        <option value="">Select Category</option>
        <option value="advertisement">Advertisement</option>
        <option value="jobs">Jobs</option>
        <option value="news">News</option>
        <option value="education">Education</option>         
        <option value="professional_tips">Professional Tips</option>
      </select>

      <label>Title / Headline:</label>
      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <label>Description:</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Contact Info:</label>
      <input
        type="text"
        name="contact"
        value={formData.contact}
        onChange={handleChange}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Post Now"}
      </button>
    </form>
  );
};

export default CustomerForm;
