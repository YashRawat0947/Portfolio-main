import { useRef } from 'react';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import useReveal from '../hooks/useReveal';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const Projects = () => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  return (
    <section id="projects" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">03 / Projects</div>
          <h2 className="section-title">Featured Engineering Systems</h2>
          <p className="section-subtitle">
            End-to-end systems spanning offline Transformer sign translation, multi-view vision-language
            damage inspection, and low-latency agentic WebSocket platforms.
          </p>
          <div className="section-line" />
        </div>

        <div className="projects-bento">
          {PROJECTS.map((project, i) => {
            const isFlagship = i === 0;
            return (
              <article
                key={project.id}
                className={`glass-card project-card reveal ${isFlagship ? 'project-card-flagship' : ''}`}
                style={{
                  transitionDelay: `${i * 0.08}s`,
                  borderColor: `color-mix(in srgb, ${project.accent} 28%, transparent)`,
                }}
              >
                <div>
                  <div className="project-top">
                    <div className="project-badge" style={{ color: project.accent }}>
                      <Sparkles size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.35rem' }} />
                      {project.badge}
                    </div>

                    <div className="project-links">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-pill"
                          style={{ color: project.accent, borderColor: `color-mix(in srgb, ${project.accent} 40%, transparent)` }}
                          data-hover
                        >
                          <ExternalLink size={13} />
                          {project.liveLabel || 'Live Demo'}
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-pill"
                        data-hover
                      >
                        <GithubIcon size={13} />
                        GitHub
                      </a>
                    </div>
                  </div>

                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-tagline">{project.tagline}</p>

                  {project.metrics && (
                    <div className="project-metrics-row">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="project-metric-box">
                          <div className="project-metric-val" style={{ color: project.accent }}>
                            {m.value}
                          </div>
                          <div className="project-metric-label">{m.label}</div>
                          <div className="project-metric-sub">{m.sub}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.pipeline && (
                    <div className="pipeline-strip">
                      {project.pipeline.map((node, idx) => (
                        <span key={node} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                          <span
                            className="pipeline-node"
                            style={{ borderColor: `color-mix(in srgb, ${project.accent} 30%, transparent)` }}
                          >
                            {node}
                          </span>
                          {idx < project.pipeline.length - 1 && (
                            <ArrowRight size={12} className="pipeline-arrow" style={{ color: project.accent }} />
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="project-bullets">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.75rem' }} className="reveal">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            data-hover
          >
            <GithubIcon size={16} />
            Explore All Repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
