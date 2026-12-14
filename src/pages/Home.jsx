import Intro from "../components/Intro.jsx";
import ActivityHeatmap from "../components/ActivityHeatmap.jsx";
import FeaturedWork from "../components/FeaturedWork.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
  return (
    <main id="main">
      <Intro />
      <ActivityHeatmap />
      <FeaturedWork />
      <Contact />
    </main>
  );
}
