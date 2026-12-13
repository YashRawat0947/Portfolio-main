import { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  Download,
  ShieldCheck,
  Calendar,
  Building2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';

const CertificateModal = ({ certificate, onClose }) => {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!certificate) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      if (e.key === '-') setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const toggleZoom = () => {
    setZoom((z) => (z > 1 ? 1 : 1.75));
  };

  return (
    <div
      className="cert-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      onClick={onClose}
    >
      <div
        className="cert-modal-panel"
        onClick={(e) => e.stopPropagation()}
        style={{ '--cert-accent': certificate.accent || 'var(--cyan)' }}
      >
        <div className="cert-modal-header">
          <div>
            <div className="cert-modal-badge">
              <ShieldCheck size={14} />
              VERIFIED CREDENTIAL
            </div>
            <h3 className="cert-modal-title">{certificate.title}</h3>
            <div className="cert-modal-meta">
              <span>
                <Building2 size={13} />
                {certificate.issuer}
              </span>
              <span>
                <Calendar size={13} />
                {certificate.period}
              </span>
            </div>
          </div>

          <div className="cert-modal-header-controls">
            <div className="cert-zoom-controls" aria-label="Zoom controls">
              <button
                type="button"
                className="cert-modal-icon-btn"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                data-hover
              >
                <ZoomOut size={15} />
              </button>
              <span className="cert-zoom-readout">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                className="cert-modal-icon-btn"
                onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                disabled={zoom >= 2.5}
                aria-label="Zoom in"
                data-hover
              >
                <ZoomIn size={15} />
              </button>
              {zoom > 1 && (
                <button
                  type="button"
                  className="cert-modal-icon-btn"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  data-hover
                >
                  <RotateCcw size={14} />
                </button>
              )}
            </div>

            <button
              type="button"
              className="cert-modal-close"
              onClick={onClose}
              aria-label="Close certificate preview"
              data-hover
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="cert-modal-image-wrap">
          <img
            src={certificate.image}
            alt={certificate.title}
            onClick={toggleZoom}
            className={`cert-modal-image ${zoom > 1 ? 'zoomed' : ''}`}
            style={{
              width: zoom > 1 ? `${zoom * 100}%` : 'auto',
              maxWidth: zoom > 1 ? 'none' : '100%',
              maxHeight: zoom > 1 ? 'none' : '64vh',
            }}
            title={zoom > 1 ? 'Click to reset zoom' : 'Click to zoom in'}
          />
        </div>

        <div className="cert-modal-footer">
          <div className="cert-modal-ref">
            <div>{certificate.role}</div>
            <div className="cert-modal-ref-sub">{certificate.reference}</div>
          </div>

          <div className="cert-modal-actions">
            <a
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline cert-modal-btn"
              data-hover
            >
              <ExternalLink size={14} />
              Full Size
            </a>
            <a
              href={certificate.image}
              download={`${certificate.id}-certificate.jpg`}
              className="btn-primary cert-modal-btn"
              data-hover
            >
              <Download size={14} />
              Save Image
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
