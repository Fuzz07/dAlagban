import { PROJECTS, SITE_CONFIG } from "../data/portfolio";

export default function ProjectsSection() {
  return (
    <section
      aria-labelledby="work-heading"
      className="work-section"
      data-scroll-section=""
      id="work"
    >
      <div className="container-6xl">
        <div className="work-header-row">
          <header className="sec-header">
            <h2
              className="sec-title"
              data-scroll-item="headline"
              id="work-heading"
            >
              Selected <span className="accent-italic">Builds</span>
            </h2>
            <p
              className="sec-sub"
              data-scroll-item="rise"
              data-scroll-stagger="1"
            >
              Laravel applications and PHP websites built around real workflows,
              from original projects to organization contributions.
            </p>
          </header>

          <a
            className="github-pill"
            data-scroll-item="right"
            data-scroll-stagger="1"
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
          {PROJECTS.map((project, idx) => (
            <article
              className="project-card"
              data-depth=""
              data-scroll-item={idx % 2 === 0 ? "card-left" : "card-right"}
              data-scroll-stagger={idx % 2}
              key={project.id}
            >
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
                    {project.contributed && (
                      <span className="project-chip project-chip--contributed">
                        CONTRIBUTED
                      </span>
                    )}
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-footer">
                    <span>
                      {project.href.includes("github.com")
                        ? "VIEW REPOSITORY"
                        : "VIEW LIVE SITE"}
                    </span>
                    <span aria-hidden="true" className="project-arrow">
                      →
                    </span>
                  </div>
                </div>
              </a>
              {project.liveHref && (
                <a
                  className="project-live-link"
                  href={project.liveHref}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>VISIT LIVE SITE</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
