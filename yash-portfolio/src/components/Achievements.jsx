import { useRef } from 'react';
import { Award, Calendar, Eye, MapPin, ShieldCheck, Trophy } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { CERTIFICATES } from '../data/portfolioData';

const SIH_PARTNERS = [
  'Ministry of Education',
  'AICTE',
  "MoE's Innovation Cell",
  'SBI Foundation',
  'TCS (Evaluation Partner)',
  'Hack2Skill',
];

const ALL_CERTS = [CERTIFICATES.oicl, CERTIFICATES.threeW, CERTIFICATES.sih];

const Achievements = ({ onSelectCertificate }) => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  return (
    <section id="achievements" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">05 / Achievements &amp; Credentials</div>
          <h2 className="section-title">Milestones &amp; Verified Certificates</h2>
          <p className="section-subtitle">
            National-level hackathon recognition alongside official internship completion letters and certificates.
          </p>
          <div className="section-line" />
        </div>

        {/* ── Hero Achievement: Smart India Hackathon 2024 ── */}
        <div
          className="glass-card reveal"
          style={{
            border: '1px solid rgba(255, 107, 53, 0.34)',
            background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.05) 0%, rgba(124, 58, 237, 0.06) 100%)',
            padding: '2.25rem',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-60px',
              right: '-60px',
              width: '250px',
              height: '250px',
              background: 'radial-gradient(circle, rgba(255, 107, 53, 0.14) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1.25rem',
              marginBottom: '1.6rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.25), rgba(245, 158, 11, 0.2))',
                  border: '1px solid rgba(255, 107, 53, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--orange)',
                  flexShrink: 0,
                }}
              >
                <Trophy size={26} />
              </div>

              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: 'var(--orange)',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    marginBottom: '0.3rem',
                  }}
                >
                  ★ National Grand Finale Finalist
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.15 }}>
                  Smart India Hackathon 2024
                </h3>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--orange)',
                  background: 'rgba(255, 107, 53, 0.1)',
                  border: '1px solid rgba(255, 107, 53, 0.3)',
                  padding: '0.42rem 0.95rem',
                  borderRadius: '999px',
                }}
              >
                PSID: 1727
              </span>
              {onSelectCertificate && (
                <button
                  type="button"
                  className="exp-cert-btn"
                  onClick={() => onSelectCertificate(CERTIFICATES.sih)}
                  style={{
                    color: 'var(--orange)',
                    border: '1px solid rgba(255, 107, 53, 0.35)',
                  }}
                  data-hover
                >
                  <Award size={14} />
                  Inspect SIH Certificate
                </button>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={12} /> NODAL CENTER
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                IIT Gandhinagar
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={12} /> FINALE DATES
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                December 10–13, 2024
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <ShieldCheck size={12} /> RECOGNITION
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                National Finalist
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(255, 107, 53, 0.3), transparent)', marginBottom: '1.35rem' }} />

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--text-muted)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.7rem' }}>
            Organizers &amp; Official Partners
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {SIH_PARTNERS.map((partner) => (
              <span
                key={partner}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  padding: '0.3rem 0.78rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 107, 53, 0.24)',
                  color: 'var(--orange)',
                  background: 'rgba(255, 107, 53, 0.07)',
                }}
              >
                {partner}
              </span>
            ))}
          </div>
        </div>

        {/* ── Verified Certificates Gallery ── */}
        <div className="subsection-eyebrow reveal" style={{ marginTop: '3.25rem' }}>
          Verified Certificates &amp; Official Letters
        </div>

        <div className="certs-grid">
          {ALL_CERTS.map((cert, i) => (
            <div
              key={cert.id}
              className="glass-card cert-card reveal"
              style={{
                transitionDelay: `${i * 0.08}s`,
                borderColor: `color-mix(in srgb, ${cert.accent} 25%, transparent)`,
              }}
              role="button"
              tabIndex={0}
              onClick={() => onSelectCertificate?.(cert)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCertificate?.(cert);
                }
              }}
              data-hover
            >
              <div className="cert-thumb-wrap">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="cert-thumb-img"
                  loading="lazy"
                />
                <div className="cert-thumb-overlay">
                  <span className="cert-zoom-chip">
                    <Eye size={12} />
                    Inspect
                  </span>
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    color: cert.accent,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginBottom: '0.3rem',
                  }}
                >
                  {cert.period}
                </div>
                <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {cert.shortTitle}
                </h4>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                  {cert.role}
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: '0.85rem' }}>
                  {cert.summary}
                </p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: cert.accent,
                  }}
                >
                  <Eye size={13} />
                  Click to Inspect Certificate
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
