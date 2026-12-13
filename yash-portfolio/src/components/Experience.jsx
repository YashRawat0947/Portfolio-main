import { useRef, useEffect } from 'react';
import { Award, GraduationCap, BookOpen, ArrowRight } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { CERTIFICATES, EDUCATION, EXPERIENCES } from '../data/portfolioData';

const ScrollTimeline = ({ containerRef }) => {
  const fillRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      const fill = fillRef.current;
      if (!el || !fill) return;
      const { top, height } = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (viewH - top) / (height + viewH * 0.25)));
      fill.style.height = `${progress * 100}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [containerRef]);

  return (
    <div
      className="edu-timeline-track"
      style={{
        position: 'absolute',
        left: '50%',
        top: 0,
        bottom: 0,
        transform: 'translateX(-50%)',
        width: '2px',
        background: 'rgba(0, 245, 255, 0.08)',
        zIndex: 1,
      }}
    >
      <div
        ref={fillRef}
        style={{
          width: '100%',
          height: '0%',
          background: 'linear-gradient(to bottom, var(--purple-bright), var(--green))',
          boxShadow: '0 0 10px var(--cyan), 0 0 24px rgba(0, 245, 255, 0.3)',
          borderRadius: '2px',
          position: 'relative',
          transition: 'height 0.12s linear',
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: '-6px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: 'var(--cyan)',
            boxShadow: '0 0 14px var(--cyan)',
            border: '2.5px solid var(--bg-dark)',
          }}
        />
      </div>
    </div>
  );
};

const NodeDot = ({ color }) => (
  <div
    style={{
      width: '18px',
      height: '18px',
      borderRadius: '50%',
      background: color,
      boxShadow: `0 0 16px ${color}, 0 0 32px ${color}55`,
      border: '3px solid var(--bg-dark)',
      flexShrink: 0,
      zIndex: 2,
      position: 'relative',
    }}
  />
);

const Connector = ({ side, color }) => (
  <div
    className="edu-connector"
    style={{
      position: 'absolute',
      top: '50%',
      [side]: '-2rem',
      transform: 'translateY(-50%)',
      width: '2rem',
      height: '1px',
      background: `linear-gradient(${side === 'right' ? 'to right' : 'to left'}, transparent, ${color})`,
    }}
  />
);

const Experience = ({ onSelectCertificate }) => {
  const sectionRef = useRef(null);
  const eduRef = useRef(null);
  useReveal(sectionRef);

  return (
    <section id="experience" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">02 / Experience &amp; Education</div>
          <h2 className="section-title">Industry Experience &amp; Academics</h2>
          <p className="section-subtitle">
            Hands-on internships across applied computer vision and real-time backend engineering,
            backed by official completion letters and verified certificates.
          </p>
          <div className="section-line" />
        </div>

        {/* ══════════════════════════════
            WORK EXPERIENCE
        ══════════════════════════════ */}
        <div className="subsection-eyebrow reveal">Work Experience</div>

        {EXPERIENCES.map((exp, idx) => {
          const cert = CERTIFICATES[exp.certificateId];
          return (
            <div
              key={exp.id}
              className="glass-card exp-card reveal"
              style={{
                transitionDelay: `${idx * 0.1}s`,
                border: `1px solid rgba(${exp.accentRgb}, 0.28)`,
                background: `linear-gradient(135deg, rgba(${exp.accentRgb}, 0.05) 0%, rgba(124, 58, 237, 0.04) 100%)`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-60px',
                  right: '-60px',
                  width: '240px',
                  height: '240px',
                  background: `radial-gradient(circle, rgba(${exp.accentRgb}, 0.12) 0%, transparent 70%)`,
                  pointerEvents: 'none',
                }}
              />

              <div className="exp-card-header">
                <div>
                  <div className="exp-status" style={{ color: exp.accent }}>
                    ✓ {exp.badge}
                  </div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-company" style={{ color: exp.accent }}>
                    {exp.company}
                  </div>
                  <div className="exp-dept">{exp.department} · {exp.exactDates}</div>
                </div>

                <div className="exp-header-right">
                  <div
                    className="exp-date-pill"
                    style={{
                      color: exp.accent,
                      background: `rgba(${exp.accentRgb}, 0.1)`,
                      border: `1px solid rgba(${exp.accentRgb}, 0.28)`,
                    }}
                  >
                    {exp.period}
                  </div>
                  {cert && onSelectCertificate && (
                    <button
                      type="button"
                      className="exp-cert-btn"
                      onClick={() => onSelectCertificate(cert)}
                      style={{
                        color: exp.accent,
                        border: `1px solid rgba(${exp.accentRgb}, 0.35)`,
                      }}
                      data-hover
                    >
                      <Award size={14} />
                      {exp.certificateLabel}
                    </button>
                  )}
                </div>
              </div>

              <div className="pipeline-strip">
                {exp.pipeline.map((step, i) => (
                  <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span
                      className="pipeline-node"
                      style={{ borderColor: `rgba(${exp.accentRgb}, 0.28)` }}
                    >
                      {step}
                    </span>
                    {i < exp.pipeline.length - 1 && (
                      <ArrowRight size={13} className="pipeline-arrow" style={{ color: exp.accent }} />
                    )}
                  </span>
                ))}
              </div>

              <div className="exp-highlights-grid">
                {exp.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="exp-subcard"
                    style={{
                      background: `rgba(${exp.accentRgb}, 0.03)`,
                      border: `1px solid rgba(${exp.accentRgb}, 0.14)`,
                    }}
                  >
                    <div className="exp-subcard-title">{item.title}</div>
                    <div className="exp-subcard-desc">{item.desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {exp.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );
        })}

        {/* ══════════════════════════════
            EDUCATION TIMELINE
        ══════════════════════════════ */}
        <div className="subsection-eyebrow reveal" style={{ marginTop: '4rem' }}>
          Education
        </div>

        <div ref={eduRef} style={{ position: 'relative' }}>
          <ScrollTimeline containerRef={eduRef} />

          {EDUCATION.map((edu, idx) => {
            const isRight = edu.side === 'right';
            const cardMarkup = (
              <div className="edu-timeline-card-col reveal" style={{ [isRight ? 'paddingLeft' : 'paddingRight']: '2.5rem' }}>
                <div
                  className="glass-card"
                  style={{
                    border: `1px solid rgba(${edu.accentRgb}, 0.24)`,
                    padding: '1.75rem',
                    position: 'relative',
                    overflow: 'visible',
                  }}
                >
                  <Connector side={isRight ? 'left' : 'right'} color={`rgba(${edu.accentRgb}, 0.45)`} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ color: edu.accent }}>
                      {edu.icon === 'graduation' ? <GraduationCap size={28} /> : <BookOpen size={26} />}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        background: `rgba(${edu.accentRgb}, 0.12)`,
                        border: `1px solid rgba(${edu.accentRgb}, 0.35)`,
                        color: edu.accent,
                        padding: '0.32rem 0.9rem',
                        borderRadius: '20px',
                        fontWeight: '700',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {edu.badge}
                    </div>
                  </div>

                  <div style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {edu.degree}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: edu.accent, marginBottom: '0.3rem' }}>
                    {edu.institution}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
                    {edu.period}
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                        {edu.scoreLabel}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: edu.accent }}>
                        {edu.scoreValue}
                      </span>
                    </div>
                    <div style={{ height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${edu.pct}%`,
                          background: `linear-gradient(90deg, ${edu.accent}, rgba(${edu.accentRgb}, 0.6))`,
                          boxShadow: `0 0 10px rgba(${edu.accentRgb}, 0.5)`,
                          borderRadius: '4px',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );

            const dateMarkup = (
              <div
                className="edu-timeline-date-col reveal"
                style={{
                  [isRight ? 'paddingRight' : 'paddingLeft']: '2rem',
                  textAlign: isRight ? 'right' : 'left',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}>
                  {edu.period}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: edu.accent, opacity: 0.75, marginTop: '0.3rem' }}>
                  {isRight ? `${edu.subtitle} →` : `← ${edu.subtitle}`}
                </div>
              </div>
            );

            return (
              <div
                key={edu.id}
                className="edu-timeline-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 40px 1fr',
                  alignItems: 'center',
                  marginBottom: idx < EDUCATION.length - 1 ? '3.5rem' : 0,
                }}
              >
                {isRight ? dateMarkup : cardMarkup}
                <div className="edu-timeline-centre" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                  <NodeDot color={edu.accent} />
                </div>
                {isRight ? cardMarkup : dateMarkup}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
