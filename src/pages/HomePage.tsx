import { Link } from "react-router-dom";
import { Hero } from "../components/Hero";
import { Skills } from "../components/Skills";
import { WorkReel } from "../components/WorkReel";
import { experience, contributions } from "../data/content";

export function HomePage() {
  return (
    <main id="main">
      <Hero />
      <WorkReel />
      <section className="section section-inner" id="open-source">
        <h2>Open source contributions</h2>
        <div className="contributions">
          {contributions.map((pr) => (
            <article className="skill-card" key={pr.url}>
              <h3>
                <a className="contribution-link" href={pr.url} target="_blank" rel="noreferrer">
                  <img src={pr.logo} width="48" height="48" loading="lazy" alt="" />
                  {pr.repo} ↗
                </a>
              </h3>
              <p className="lede">{pr.body}</p>
            </article>
          ))}
        </div>
      </section>
      <Skills />
      <section className="section" id="experience">
        <div className="section-inner">
          <p className="section-tag">Experience</p>
          <h2>Engineering roles</h2>
          <div className="exp">
            {experience.map((job) => (
              <article key={job.org + job.dates}>
                <div className="exp__dates">{job.dates}</div>
                <div>
                  <h3>{job.role}</h3>
                  <div className="exp__org">{job.org}</div>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <Link className="cta" to="/about">
            Education and certifications →
          </Link>
        </div>
      </section>
    </main>
  );
}
