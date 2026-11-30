import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import MixMasteringApp from "./MixMasteringApp.jsx";
import "./styles/mix-mastering.css";

createRoot(document.getElementById("mix-mastering-root")).render(
  <StrictMode>
    <MixMasteringApp />
  </StrictMode>,
);
