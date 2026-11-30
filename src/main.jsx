import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { CarProvider } from "./context/CarContext";
import { RentalProvider } from "./context/RentalContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CarProvider>
          <RentalProvider>
            <App />
          </RentalProvider>
        </CarProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);