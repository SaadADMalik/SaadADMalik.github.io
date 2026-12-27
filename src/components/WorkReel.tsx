import { Link } from "react-router-dom";
import { projects } from "../data/content";
import { Arrow } from "./Arrow";
import { WorkMedia } from "./WorkMedia";

export function WorkReel() {
  return (
    <section className="reel section" id="work">
      <div className="section-inner">
        <div className="reel-head">
          <h2>Selected work<span>.</span></h2>
          <Link className="text-link" to="/work">All projects <Arrow angle={-45}/></Link>
        </div>
        <div className="projects">
          {projects.map(project => (
            <article key={project.slug} className="project">
              <div>
                <p className="section-tag">{project.num} / {project.eyebrow}</p>
                <h3><Link to={project.href}>{project.title}</Link></h3>
                <p className="lede">{project.claim}</p>
                <Link className="cta" to={project.href}>View case study <Arrow angle={-45}/></Link>
              </div>
              <div className="stage">
                <WorkMedia project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
