import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // sem este import o shadcn/Tailwind não têm estilo
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
