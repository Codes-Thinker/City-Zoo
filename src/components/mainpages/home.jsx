import Hero from "../pages/home/hero";
import Welcome from "../pages/home/welcome"
import Facilities from "../pages/home/facilities"
import SchoolVisits from "../pages/home/schoolvisits"
import Gallery from "../pages/home/gallery"
import Stats from "../pages/home/stats"

const Home = () => {
  return (
    <main>
      <Hero />
      <Welcome />
      <Facilities />
      <Stats />
      <SchoolVisits />
      <Gallery />
    </main>
  );
};

export default Home;