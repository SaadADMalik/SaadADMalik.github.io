import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Nav";

export function App() {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    const anchor = document.getElementById(hash.slice(1));
    if (anchor) anchor.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    else window.scrollTo(0, 0);
  }, [key, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <div className="page" key={pathname}>
        <Outlet />
        <Footer />
      </div>
    </>
  );
}
