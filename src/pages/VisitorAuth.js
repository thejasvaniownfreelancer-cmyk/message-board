import React, { useState } from "react";
import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const VisitorAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate(); // ✅ for redirect

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const userCred = await signInWithEmailAndPassword(auth, email, password);
        localStorage.setItem("visitorId", userCred.user.uid);
        setMessage("Login successful!");
        navigate("/visitor"); // ✅ redirect after login
      } else {
        const userCred = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        await setDoc(doc(db, "visitors", userCred.user.uid), {
          email,
          subscription: null,
          active: false,
        });
        localStorage.setItem("visitorId", userCred.user.uid);
        setMessage("Registration successful!");
        setTimeout(() => {
  window.location.href = "/subscription";
}, 800);
        navigate("/subscription"); // ✅ redirect to subscription page
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div data-aos="fade-up" className="login-container">
      <h2>{isLogin ? "Visitor Login" : "Visitor Register"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isLogin ? "Login" : "Register"}</button>
      </form>

      <p
        onClick={() => setIsLogin(!isLogin)}
        style={{ cursor: "pointer", color: "#f2f2f2ff" }}
      >
        {isLogin ? "Need an account? Register" : "Already have an account? Login"}
      </p>

      <p>{message}</p>
    </div>
  );
};

export default VisitorAuth;
