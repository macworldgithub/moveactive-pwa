import { Clock, Play } from 'lucide-react';
import type { MovementClass } from '../types/demo';

interface AdminContentProps {
  classes: MovementClass[];
  onTogglePublished: (classId: string) => void;
}

export function AdminContent({ classes, onTogglePublished }: AdminContentProps) {
  return (
    <div className="ma-stack" style={{ gap: 20 }}>
      <section className="ma-page-header">
        <div className="ma-eyebrow">CURATED CONTENT</div>
        <div className="ma-title-row">
          <h2 className="ma-display-title">
            Considered
            <br />
            movement.
          </h2>
          <span className="ma-status-pill">
            <span className="ma-dot-sage" aria-hidden="true" />
            {classes.filter((c) => c.published).length} published
          </span>
        </div>
        <p className="ma-page-subtitle">
          Guided sessions and studio series available across the MoveActive demo.
        </p>
      </section>

      <section className="ma-content-grid" aria-label="Content library">
        {classes.map((item) => (
          <article key={item.id} className="ma-media-card">
            <div className="ma-media-cover">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="ma-media-body">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className="ma-tag-pill" style={{ marginTop: 0 }}>
                    {item.modality}
                  </span>
                  <span
                    className={`ma-pill-status ${item.published ? 'approved' : 'pending'}`}
                  >
                    {item.published ? 'Live' : 'Draft'}
                  </span>
                </div>
                <h3 className="ma-queue-name" style={{ marginTop: 12 }}>
                  {item.title}
                </h3>
                <p className="ma-queue-meta">
                  {item.studioName} · {item.level}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8 }}>
                <span className="ma-kpi-caption" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Clock size={13} />
                  {item.durationMin} min
                </span>
                <button
                  type="button"
                  className="ma-btn-soft"
                  onClick={() => onTogglePublished(item.id)}
                >
                  <Play size={13} />
                  <span>{item.published ? 'Unpublish' : 'Publish'}</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
