// src/sections/App.js
import React, { useEffect, useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Hero from "./Hero";
import CompanyInfo from "./CompanyInfo";
import HowItWorks from "./HowItWorks";
import WhyChoose from "./WhyChoose";
import Community from "./Community";
import Contact from "./Contact";
import Footer from "./Footer";
import CustomerPage from "../pages/Customer";
import VisitorPage from "../pages/VisitorPage";
import VisitorAuth from "../pages/VisitorAuth";  // ✅ add this line
import AdminDashboard from "../pages/AdminDashboard";
import AdminLogin from "../pages/AdminLogin";
import MyPlan from "../pages/MyPlan";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { auth } from "../firebase"; // ✅ for user  session
import Subscription from "../pages/Subscription"; // ✅ import Subscription
import PaymentPage from "../pages/PaymentPage"; // ✅ import PaymentPage
import SubscriptionManual from "../pages/SubscriptionManual"; // ✅ add this import
import AdminSubscriptions from "../pages/AdminSubscriptions";

// ✅ AOS imports
import AOS from "aos";
import "aos/dist/aos.css";

const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem("isAdminAuthenticated");
  return isAuth ? children : <Navigate to="/admin-login" />;
};

const App = () => {
  const [visitor, setVisitor] = useState(null);

  // ✅ Track visitor login (Firebase Auth)
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setVisitor(user);
    });
    return () => unsubscribe();
  }, []);

  // ✅ Initialize AOS once
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: true, // animate only once
    });
  }, []);

  return (
    <>
      {/* ---------- HEADER ---------- */}
      <header className="site-header">
        <div className="brand">
          <img
            src={process.env.PUBLIC_URL + "/assets/logo.png"}
            alt="Logo"
            className="logo"
          />
          <div className="brand-text">
            <div className="main-text">VOICEMAIL</div>
            <div className="sub-text">GLOBAL MESSAGE BOARD</div>
          </div>
        </div>

        <button
          className="nav-toggle"
          id="nav-toggle"
          onClick={() =>
            document.querySelector(".main-nav").classList.toggle("open")
          }
        >
          ☰
        </button>

        <nav className="main-nav">
          <Link className="active" to="/">Home</Link>
          <a href="#about">About us</a>
          <Link to="/customers">Customer</Link>
          <Link to="/visitor-auth">Visitor</Link>
          <a href="#contact">Contact us</a>
          <Link to="/admin-login">Admin</Link>
        </nav>
      </header>

      {/* ---------- ROUTES ---------- */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <CompanyInfo />
              <HowItWorks />
              <WhyChoose />
              <Community />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* ---------- Customer ---------- */}
        <Route path="/customers" element={<CustomerPage />} />

        {/* ---------- Visitor Auth ---------- */}
        <Route path="/visitor-auth" element={<VisitorAuth />} />

        {/* ---------- Visitor Page (Protected) ---------- */}
        <Route
          path="/visitor"
          element={visitor ? <VisitorPage /> : <Navigate to="/visitor-auth" />}
        />

        {/* ---------- My Plan (Protected) ---------- */}
        <Route
          path="/my-plan"
          element={visitor ? <MyPlan /> : <Navigate to="/visitor-auth" />}
        />

        {/* ---------- Admin ---------- */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        <Route path="/subscription" element={<Subscription />} />
        <Route path="/subscription-manual" element={<SubscriptionManual />} />

        {/* ---------- Payment Page (Protected) ---------- */}
        <Route
          path="/payment"
          element={visitor ? <PaymentPage /> : <Navigate to="/visitor-auth" />}
        />

        <Route
          path="/admin-subscriptions"
          element={
            <PrivateRoute>
              <AdminSubscriptions />
            </PrivateRoute>
          }
        />

        {/* ---------- Catch-All ---------- */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <ToastContainer position="top-center" autoClose={3000} theme="colored" />
    </>
  );
};

export default App;
