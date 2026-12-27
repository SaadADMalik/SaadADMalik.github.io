import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Email } from "./Email";
import { person } from "../data/content";


const links = [
  ["/", "Home"], ["/work", "Work"], ["/#skills", "Skills"],
  ["/#experience", "Experience"], ["/about", "About"],
];

export function Navbar() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  return (
    <header className="navbar" onKeyDown={event => {
      if (event.key === "Escape") setOpen(false);
    }}>
      <div className="shell">
        <Link to="/" className="logo" aria-label={person.name + " home"}>Saad <em>W.</em></Link>
        <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
          {open ? "Close ×" : "Menu ☰"}
        </button>
        <nav id="links" className={open ? "open" : ""} aria-label="Primary">
          {links.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              aria-current={pathname + hash === to || (to === "/work" && (pathname.startsWith("/work/") || hash === "#work")) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Email className="talk" onOpen={() => setOpen(false)}/>
      </div>
    </header>
  );
}
