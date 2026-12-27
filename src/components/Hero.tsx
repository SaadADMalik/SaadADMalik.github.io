import { Link } from "react-router-dom";
import { person } from "../data/content";
import { Arrow } from "./Arrow";

export function Hero() {
  return (
    <section id="hero">
      <div className="intro">
        <div className="intro__copy">
          <p className="role"><span/>AI Engineer &nbsp; / &nbsp; {person.years}</p>
          <h1>Saad <em>W.</em></h1>
          <p className="summary">
            I’m a builder. I turn messy problems into reliable software.
            <br />
            If I ship it, I own it.
          </p>
          <div className="actions">
            <Link className="cta" to="/#work">Explore work <Arrow angle={90}/></Link>
            <a className="resume" href={person.resume} download="Saad-W-Resume.pdf">
              Résumé <Arrow angle={45}/>
            </a>
          </div>
        </div>
        <div className="portrait">
          <img
            src={person.photo}
            alt={"Portrait of " + person.name}
            width="1254"
            height="1254"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="intro-bar">
        <span className="local">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>
          </svg>
          {person.city}, {person.country}
        </span>
        <div className="social">
          <a href={person.github} target="_blank" rel="noreferrer">GitHub <Arrow angle={-45}/></a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow angle={-45}/></a>
        </div>
      </div>
    </section>
  );
}
