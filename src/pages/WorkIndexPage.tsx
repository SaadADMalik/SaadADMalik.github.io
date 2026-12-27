import { Link } from "react-router-dom";
import { Arrow } from "../components/Arrow";
import { projects } from "../data/content";

export function WorkIndexPage() {
  return (
    <main id="main" className="section">
      <div className="section-inner">
        <h1>All projects<span>.</span></h1>
        <div className="archive">
          {projects.map(project => (
            <Link key={project.slug} to={project.href}>
              <div className="stage"><img loading="lazy" decoding="async" src={project.plate} alt="" /></div>
              <p className="section-tag">{project.eyebrow}</p>
              <h2>{project.title} <Arrow angle={-45}/></h2>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
