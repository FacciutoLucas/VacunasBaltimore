import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

document.documentElement.lang =
  localStorage.getItem("vacunas-lang") ||
  (navigator.language?.startsWith("es") ? "es" : "en");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
