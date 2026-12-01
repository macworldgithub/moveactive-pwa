import { Calendar, CheckCircle2, ShoppingBag, Sparkles } from 'lucide-react';
import { DEMO_PRODUCTS } from '../data/demoData';
import type { MovementClass, StudioTab } from '../types/demo';

interface StudioViewProps {
  activeTab: StudioTab;
  classes: MovementClass[];
  demoOrders: number;
  demoSessionsCompleted: number;
  onUpdatePartnerProfile: () => void;
  onPlaceDemoOrder: (productName: string) => void;
  onCompleteSession: (classTitle: string) => void;
}

export function StudioView({
  activeTab,
  classes,
  demoOrders,
  demoSessionsCompleted,
  onUpdatePartnerProfile,
  onPlaceDemoOrder,
  onCompleteSession,
}: StudioViewProps) {
  if (activeTab === 'schedule') {
    return (
      <div className="ma-stack" style={{ gap: 20 }}>
        <section className="ma-page-header">
          <div className="ma-eyebrow">STUDIO SCHEDULE</div>
          <div className="ma-title-row">
            <h2 className="ma-display-title">
              Weekly
              <br />
              rhythm.
            </h2>
            <span className="ma-status-pill">
              <span className="ma-dot-sage" aria-hidden="true" />
              Studio demo
            </span>
          </div>
          <p className="ma-page-subtitle">Host a demo session to update shared community metrics.</p>
        </section>

        <section className="ma-stack">
          {classes.map((c) => (
            <article key={c.id} className="ma-partner-card">
              <div className="ma-queue-left">
                <div className="ma-queue-thumb">
                  <img src={c.image} alt={c.title} />
                </div>
                <div className="ma-queue-info">
                  <h3 className="ma-queue-name">{c.title}</h3>
                  <p className="ma-queue-meta">
                    {c.modality} · {c.durationMin} min · {c.level}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="ma-btn-plum"
                onClick={() => onCompleteSession(c.title)}
              >
                <CheckCircle2 size={15} />
                <span>Log session</span>
              </button>
            </article>
          ))}
        </section>
      </div>
    );
  }

  if (activeTab === 'orders') {
    return (
      <div className="ma-stack" style={{ gap: 20 }}>
        <section className="ma-page-header">
          <div className="ma-eyebrow">STUDIO MERCHANDISE</div>
          <div className="ma-title-row">
            <h2 className="ma-display-title">
              Tactile
              <br />
              essentials.
            </h2>
            <span className="ma-status-pill">
              <span className="ma-dot-sage" aria-hidden="true" />
              {demoOrders} demo orders
            </span>
          </div>
          <p className="ma-page-subtitle">Simulate a studio order to update the shared demo state.</p>
        </section>

        <section className="ma-stack">
          {DEMO_PRODUCTS.map((product) => (
            <article key={product.id} className="ma-partner-card">
              <div className="ma-queue-left">
                <div className="ma-queue-thumb">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="ma-queue-info">
                  <h3 className="ma-queue-name">{product.name}</h3>
                  <p className="ma-queue-meta">
                    {product.subtitle} · {product.priceLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="ma-btn-plum"
                onClick={() => onPlaceDemoOrder(product.name)}
              >
                <ShoppingBag size={15} />
                <span>Demo order</span>
              </button>
            </article>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="ma-stack" style={{ gap: 20 }}>
      <section className="ma-page-header">
        <div className="ma-eyebrow">THE STUDIO PERSPECTIVE</div>
        <div className="ma-title-row">
          <h2 className="ma-display-title">
            Quietly
            <br />
            consistent.
          </h2>
          <span className="ma-status-pill">
            <span className="ma-dot-sage" aria-hidden="true" />
            Studio demo
          </span>
        </div>
        <p className="ma-page-subtitle">Manage your space, schedule, and studio essentials in one place.</p>
      </section>

      <section className="ma-kpi-grid">
        <article className="ma-kpi-card">
          <div className="ma-kpi-top">
            <span className="ma-kpi-label">Demo orders</span>
            <ShoppingBag className="ma-kpi-icon" size={18} strokeWidth={1.7} />
          </div>
          <div className="ma-kpi-value">{demoOrders}</div>
          <div className="ma-kpi-caption">Shared demo state · all perspectives</div>
        </article>

        <article className="ma-kpi-card">
          <div className="ma-kpi-top">
            <span className="ma-kpi-label">
              Demo sessions
              <br />
              completed
            </span>
            <Calendar className="ma-kpi-icon" size={18} strokeWidth={1.7} />
          </div>
          <div className="ma-kpi-value">{demoSessionsCompleted}</div>
          <div className="ma-kpi-caption">Shared demo state · all perspectives</div>
        </article>
      </section>

      <section className="ma-card">
        <h3 className="ma-card-title">Studio profile</h3>
        <p className="ma-card-subtitle">
          Publish an update to test how studio changes appear in the shared Admin activity feed.
        </p>
        <div style={{ marginTop: 18 }}>
          <button type="button" className="ma-btn-plum" onClick={onUpdatePartnerProfile}>
            <Sparkles size={15} />
            <span>Update studio details</span>
          </button>
        </div>
      </section>
    </div>
  );
}
