// Standalone portfolio (npm run dev / npm run build).
import "godrix-ui/themes/interceptor.css";
import "./layout.css";
import "./site.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(<StrictMode><App site="standalone" /></StrictMode>);
