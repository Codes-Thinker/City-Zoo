import Hero from "../pages/home/hero";
import Welcome from "../pages/home/welcome"
import Facilities from "../pages/home/facilities"
import SchoolVisits from "../pages/home/schoolvisits"
import Gallery from "../pages/home/gallery"
import Stats from "../pages/home/stats"
import Testimonials from "../pages/home/testimonials"
import Faq from "../pages/home/faq"

const Home = () => {
  return (
    <main>
      <Hero />
      <Welcome />
      <Facilities />
      <Stats />
      <SchoolVisits />
      <Gallery />
      <Testimonials />
      <Faq />
    </main>
  );
};

export default Home;