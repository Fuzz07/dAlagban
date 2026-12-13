import { PROJECTS, SITE_CONFIG } from "../data/portfolio";

export default function ProjectsSection() {
  return (
    <section aria-labelledby="work-heading" className="work-section" id="work">
      <div className="container-6xl">
        <div className="work-header-row">
          <header className="sec-header">
            <h2 className="sec-title" id="work-heading">
              Selected <span className="accent-italic">Builds</span>
            </h2>
            <p className="sec-sub">
              Production RAG engines, multi-agent systems, and fine-tuned models
              built from scratch.
            </p>
          </header>

          <a
            className="github-pill"
            href={SITE_CONFIG.githubUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span>View GitHub</span>
            <span aria-hidden="true" className="github-pill-circle">
              ↗
            </span>
          </a>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article className="project-card" key={project.id}>
              <a
                className="project-link-wrap"
                href={project.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <div className="project-thumb">
                  <img
                    alt={project.title}
                    loading="lazy"
                    src={project.image}
                  />
                </div>

                <div className="project-body">
                  <div className="project-chips">
                    {project.tags.map((tag) => (
                      <span className="project-chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-footer">
                    <span>
                      {project.href.includes("github.com")
                        ? "VIEW REPOSITORY"
                        : "VIEW LIVE SYSTEM"}
                    </span>
                    <span aria-hidden="true" className="project-arrow">
                      →
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
