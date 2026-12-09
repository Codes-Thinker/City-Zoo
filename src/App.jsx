import { Routes, Route } from "react-router-dom";
import Layout from "./components/common/layout";
import Home from "./components/mainpages/home";
import About from "./components/mainpages/about";
import Services from "./components/mainpages/services";
import Events from "./components/mainpages/events";
import Contact from "./components/mainpages/contact";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
};

export default App;