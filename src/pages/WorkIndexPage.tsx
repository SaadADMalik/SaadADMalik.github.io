import { Link } from "react-router-dom";
import { Arrow } from "../components/Arrow";
import { additionalProjects, projects } from "../data/content";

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
        <section id="more-work" className="section">
          <h2>More projects</h2>
          {additionalProjects.map((item) => (
            <article className="skill-card" key={item.name}>
              <div>
                <p className="section-tag">{item.category}</p>
                <h3>{item.name}</h3>
              </div>
              <div>
                <p className="lede">{item.description}</p>
                <p className="lede">{item.detail}</p>
                <p className="lede">{item.result}</p>
                <ul className="stack-pills" aria-label="Technology stack">
                  {item.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
