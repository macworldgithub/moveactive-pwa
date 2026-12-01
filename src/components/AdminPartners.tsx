import { Check, MapPin, Sparkles } from 'lucide-react';
import type { PartnerStudio } from '../types/demo';

interface AdminPartnersProps {
  partners: PartnerStudio[];
  onApprovePartner: (partnerId: string) => void;
  onToggleFeature: (partnerId: string) => void;
}

export function AdminPartners({ partners, onApprovePartner, onToggleFeature }: AdminPartnersProps) {
  const pendingCount = partners.filter((p) => p.status === 'awaiting_review').length;

  return (
    <div className="ma-stack" style={{ gap: 20 }}>
      <section className="ma-page-header">
        <div className="ma-eyebrow">CURATED PARTNERS</div>
        <div className="ma-title-row">
          <h2 className="ma-display-title">
            Thoughtful
            <br />
            spaces.
          </h2>
          <span className="ma-status-pill">
            <span className="ma-dot-sage" aria-hidden="true" />
            {pendingCount > 0 ? `${pendingCount} awaiting review` : 'All reviewed'}
          </span>
        </div>
        <p className="ma-page-subtitle">
          Approve partner applications and curate featured studios for the community.
        </p>
      </section>

      <section className="ma-stack" aria-label="Partner directory">
        {partners.map((partner) => (
          <article key={partner.id} className="ma-partner-card">
            <div className="ma-queue-left">
              <div className="ma-queue-thumb">
                <img src={partner.image} alt={partner.name} />
              </div>
              <div className="ma-queue-info">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <h3 className="ma-queue-name">{partner.name}</h3>
                  <span
                    className={`ma-pill-status ${
                      partner.status === 'approved' ? 'approved' : 'pending'
                    }`}
                  >
                    {partner.status === 'approved' ? 'Approved' : 'Awaiting review'}
                  </span>
                </div>
                <p className="ma-queue-meta" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <MapPin size={13} />
                  <span>
                    {partner.location} · {partner.specialty} · {partner.classesPerWeek} classes/wk
                  </span>
                </p>
              </div>
            </div>

            {partner.status === 'awaiting_review' ? (
              <button
                type="button"
                className="ma-btn-plum"
                onClick={() => onApprovePartner(partner.id)}
              >
                <span>Approve</span>
                <Check size={15} strokeWidth={2} />
              </button>
            ) : (
              <button
                type="button"
                className="ma-btn-soft"
                onClick={() => onToggleFeature(partner.id)}
              >
                <Sparkles size={14} />
                <span>{partner.featured ? 'Featured' : 'Feature space'}</span>
              </button>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
