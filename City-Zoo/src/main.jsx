import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./index.css";
import "./i18n";
import App from "./App.jsx";
import AuthProvider from "./context/authcontext";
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
      <AuthProvider>
        <TicketProvider>
          <App />
        </TicketProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);