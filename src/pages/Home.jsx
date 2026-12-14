import Intro from "../components/Intro.jsx";
import ActivityHeatmap from "../components/ActivityHeatmap.jsx";
import Updates from "../components/Updates.jsx";
import Contact from "../components/Contact.jsx";

export default function Home({ updates }) {
  return (
    <main id="main">
      <Intro />
      <ActivityHeatmap />
      <Updates updates={updates} />
      <Contact />
    </main>
  );
}
