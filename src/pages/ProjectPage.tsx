import { Link, useParams } from "react-router-dom";
import { WorkMedia } from "../components/WorkMedia";
import { projects } from "../data/content";

export function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main id="main" className="section">
        <div className="section-inner">
          <h1>Not found</h1>
          <Link className="cta" to="/work">
            Back to work →
          </Link>
        </div>
      </main>
    );
  }

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main">
      <header className="case-hero">
        <p className="section-tag">{project.eyebrow}</p>
        <h1>{project.title}</h1>
        <div className="case-summary">
          <p className="lede">{project.lede}</p>
          <aside>
            <p className="section-tag">In practice</p>
            <p>{project.focus}</p>
            {project.evaluation && (
              <a className="text-link" href={project.evaluation} target="_blank" rel="noreferrer">
                Evaluation report ↗
              </a>
            )}
          </aside>
        </div>
        <nav className="case-links" aria-label="Case study">
          <Link className="text-link" to="#walkthrough">Walkthrough ↓</Link>
          <Link className="text-link" to="#engineering">Engineering decisions ↓</Link>
          {project.live && (
            <a className="text-link" href={project.live} target="_blank" rel="noreferrer">
              Visit {project.title} ↗
            </a>
          )}
          {project.github && (
            <a className="text-link" href={project.github} target="_blank" rel="noreferrer">
              View on GitHub ↗
            </a>
          )}
        </nav>
      </header>

      <section className="case-flow section" id="walkthrough">
        <div className="section-inner">
          <p className="section-tag">Walkthrough</p>
          <h2>{project.scenario}</h2>
          <div className="case-example">
            <figure>
              <div className="case-media">
                <WorkMedia project={project} />
              </div>
              <figcaption className="case-label">Illustrative demo · Sample data</figcaption>
            </figure>
            <ol className="steps">
              {project.steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section-inner case-engineering" id="engineering">
        <h2>Engineering decisions</h2>
        <ul className="stack-pills" aria-label="Technology stack">
          {project.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        {project.sections.map((block) => (
          <article key={block.heading}>
            <h3>{block.heading}</h3>
            <div>
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </section>

      <nav className="section-inner next-project" aria-label="Other projects">
        <Link to="/work">← All projects</Link>
        <Link to={next.href}>Next / {next.title} →</Link>
      </nav>
    </main>
  );
}
