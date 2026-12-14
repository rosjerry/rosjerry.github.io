import { featuredWork } from "../data/featuredWork.js";
import WorkItem from "./WorkItem.jsx";

export default function FeaturedWork() {
  return (
    <section className="section wrap" id="work">
      <h2>Featured work</h2>
      <div className="work">
        {featuredWork.map((item) => (
          <WorkItem key={item.idx} item={item} />
        ))}
      </div>
      <p className="meta also">
        Other public repositories live on{" "}
        <a href="https://github.com/rosjerry?tab=repositories">GitHub</a>.
      </p>
    </section>
  );
}
