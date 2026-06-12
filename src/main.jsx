import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

import { BrowserRouter } from "react-router-dom";
import CartProvider from "./context/CartContext";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <CartProvider>
    <BrowserRouter>
      <App />

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />
    </BrowserRouter>
  </CartProvider>
);