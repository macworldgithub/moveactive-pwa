import { CheckCircle2, MapPin, Play, ShoppingBag } from 'lucide-react';
import { DEMO_PRODUCTS } from '../data/demoData';
import type { MovementClass, PartnerStudio, UserTab } from '../types/demo';

interface UserViewProps {
  activeTab: UserTab;
  partners: PartnerStudio[];
  classes: MovementClass[];
  demoOrders: number;
  demoSessionsCompleted: number;
  onCompleteSession: (classTitle: string) => void;
  onPlaceDemoOrder: (productName: string) => void;
}

export function UserView({
  activeTab,
  partners,
  classes,
  demoOrders,
  demoSessionsCompleted,
  onCompleteSession,
  onPlaceDemoOrder,
}: UserViewProps) {
  if (activeTab === 'sessions') {
    return (
      <div className="ma-stack" style={{ gap: 20 }}>
        <section className="ma-page-header">
          <div className="ma-eyebrow">ON-DEMAND SESSIONS</div>
          <div className="ma-title-row">
            <h2 className="ma-display-title">
              Move at
              <br />
              your pace.
            </h2>
            <span className="ma-status-pill">
              <span className="ma-dot-sage" aria-hidden="true" />
              {demoSessionsCompleted} completed
            </span>
          </div>
          <p className="ma-page-subtitle">
            Complete a guided demo session to record shared activity across perspectives.
          </p>
        </section>

        <section className="ma-stack">
          {classes.map((item) => (
            <article key={item.id} className="ma-partner-card">
              <div className="ma-queue-left">
                <div className="ma-queue-thumb">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="ma-queue-info">
                  <h3 className="ma-queue-name">{item.title}</h3>
                  <p className="ma-queue-meta">
                    {item.studioName} · {item.durationMin} min · {item.modality}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="ma-btn-plum"
                onClick={() => onCompleteSession(item.title)}
              >
                <Play size={14} />
                <span>Complete</span>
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
          <div className="ma-eyebrow">CURATED ESSENTIALS</div>
          <div className="ma-title-row">
            <h2 className="ma-display-title">
              Made for
              <br />
              practice.
            </h2>
            <span className="ma-status-pill">
              <span className="ma-dot-sage" aria-hidden="true" />
              {demoOrders} demo orders
            </span>
          </div>
          <p className="ma-page-subtitle">
            Place a demo order with zero live charges to see Admin metrics update.
          </p>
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
                <ShoppingBag size={14} />
                <span>Place order</span>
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
        <div className="ma-eyebrow">THE MEMBER PERSPECTIVE</div>
        <div className="ma-title-row">
          <h2 className="ma-display-title">
            Find your
            <br />
            next ritual.
          </h2>
          <span className="ma-status-pill">
            <span className="ma-dot-sage" aria-hidden="true" />
            User demo
          </span>
        </div>
        <p className="ma-page-subtitle">
          Discover thoughtful local studios and record sessions in the shared demo.
        </p>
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
            <CheckCircle2 className="ma-kpi-icon" size={18} strokeWidth={1.7} />
          </div>
          <div className="ma-kpi-value">{demoSessionsCompleted}</div>
          <div className="ma-kpi-caption">Shared demo state · all perspectives</div>
        </article>
      </section>

      <section className="ma-card">
        <h3 className="ma-card-title">Approved spaces</h3>
        <p className="ma-card-subtitle">Partner studios currently open in the community</p>
        <div className="ma-queue-list">
          {partners
            .filter((p) => p.status === 'approved')
            .map((partner) => (
              <div key={partner.id} className="ma-queue-item">
                <div className="ma-queue-left">
                  <div className="ma-queue-thumb">
                    <img src={partner.image} alt={partner.name} />
                  </div>
                  <div className="ma-queue-info">
                    <h4 className="ma-queue-name">{partner.name}</h4>
                    <p className="ma-queue-meta" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={12} />
                      <span>
                        {partner.location} · {partner.specialty}
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="ma-btn-soft"
                  onClick={() => onCompleteSession(`${partner.name} intro`)}
                >
                  <Play size={13} />
                  <span>Try demo</span>
                </button>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
