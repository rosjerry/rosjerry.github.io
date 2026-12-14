import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page not found — Rostomi Kutchukhidze";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <main id="main" className="not-found wrap">
      <p className="eyebrow">404</p>
      <h1>This page is not here.</h1>
      <p className="lede">
        <a href="/">Back to home</a>
      </p>
    </main>
  );
}
