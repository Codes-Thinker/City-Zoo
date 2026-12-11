import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";
import App from "./App.jsx";
import TicketProvider from "./components/common/ticketmodal";

AOS.init({
  duration: 800,
  easing: "ease-out-cubic",
  once: false,
  mirror: true,
  offset: 80,
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <TicketProvider>
      <App />
      </TicketProvider>
    </BrowserRouter>
  </StrictMode>
);