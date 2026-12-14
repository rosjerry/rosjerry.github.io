import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import { loadUpdates } from "./lib/gists.js";

export default function App() {
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    let cancelled = false;
    loadUpdates().then((items) => {
      if (!cancelled) setUpdates(items);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <BrowserRouter>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header hasUpdates={updates.length > 0} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home updates={updates} />
              <Footer />
            </>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
