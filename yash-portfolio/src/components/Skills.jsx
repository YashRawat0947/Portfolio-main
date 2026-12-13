import { useRef, useState } from 'react';
import useReveal from '../hooks/useReveal';
import { ENGINEERING_PILLARS, SKILL_CATEGORIES } from '../data/portfolioData';

const Skills = () => {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('All');
  useReveal(sectionRef);

  const filterOptions = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];
  const visibleCategories =
    activeFilter === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === activeFilter);

  return (
    <section id="skills" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">04 / Technical Skills</div>
          <h2 className="section-title">Tech Arsenal</h2>
          <p className="section-subtitle">
            Full spectrum across systems languages, low-latency APIs, distributed databases,
            PyTorch computer vision, structured multimodal LLMs, and cloud tooling.
          </p>
          <div className="section-line" />
        </div>

        <div className="skills-filter-bar reveal">
          {filterOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={`skills-filter-btn ${activeFilter === option ? 'active' : ''}`}
              onClick={() => setActiveFilter(option)}
              data-hover
            >
              {option}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((cat, i) => (
            <div
              key={cat.title}
              className="glass-card reveal"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <div className="skill-category-title">{cat.title}</div>
              <div className="skill-items">
                {cat.items.map((item) => (
                  <span key={item} className={`skill-tag ${cat.variant}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="subsection-eyebrow reveal" style={{ marginTop: '3.25rem' }}>
          Core Engineering Pillars
        </div>

        <div className="pillars-grid">
          {ENGINEERING_PILLARS.map((pillar, i) => (
            <div
              key={pillar.title}
              className="pillar-card reveal"
              style={{
                transitionDelay: `${i * 0.07}s`,
                borderColor: `color-mix(in srgb, ${pillar.color} 22%, transparent)`,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  color: pillar.color,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '0.45rem',
                }}
              >
                0{i + 1} · Pillar
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '0.8rem' }}>
                {pillar.desc}
              </p>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: pillar.color }}>
                {pillar.stack}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
