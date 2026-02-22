// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./sections/App";
import "./styles/styles.css";

// Mount point
const container = document.getElementById("root");
const root = createRoot(container);

// Render App inside Router for full navigation support
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
export default App;