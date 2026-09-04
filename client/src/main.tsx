import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

if (window.location.hostname.startsWith("staging.")) {
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex, nofollow";
  document.head.appendChild(robots);
}

createRoot(document.getElementById("root")!).render(<App />);
