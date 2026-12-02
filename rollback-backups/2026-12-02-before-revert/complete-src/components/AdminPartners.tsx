import { BadgeCheck, Check, Eye, MapPin, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { PartnerStudio } from '../types/demo';

interface AdminPartnersProps {
  partners: PartnerStudio[];
  onApprovePartner: (partnerId: string) => void;
  onToggleFeature: (partnerId: string) => void;
}

export function AdminPartners({ partners, onApprovePartner, onToggleFeature }: AdminPartnersProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<PartnerStudio | null>(null);
  const pendingCount = partners.filter((p) => p.status === 'awaiting_review').length;
  const filtered = useMemo(() => partners.filter((partner) =>
    `${partner.name} ${partner.location} ${partner.specialty}`.toLowerCase().includes(query.toLowerCase())
  ), [partners, query]);

  return (
    <div className="ma-stack admin-partners-page">
      <section className="ma-page-header">
        <div className="ma-eyebrow">THE PARTNER PERSPECTIVE</div>
        <div className="ma-title-row"><h2 className="ma-display-title">Partners.</h2><span className="ma-status-pill"><span className="ma-dot-sage" />Admin demo</span></div>
        <p className="ma-page-subtitle">Good studios. Great people. A growing community.</p>
      </section>

      <section className="admin-partner-tools">
        <label className="studio-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search studios or suburbs" aria-label="Search studios or suburbs" /></label>
        <span className="ma-tag-pill">Seeded partner directory</span>
      </section>

      <section className="admin-partner-grid" aria-label="Partner directory">
        {filtered.map((partner) => (
          <article className="admin-partner-card" key={partner.id}>
            <div className="admin-partner-cover"><img src={partner.image} alt={`${partner.name} studio`} /></div>
            <div className="admin-partner-body">
              <div className="admin-partner-badges">
                <span className={`ma-pill-status ${partner.status === 'approved' ? 'approved' : 'pending'}`}>{partner.status === 'approved' ? 'Approved' : 'Awaiting review'}</span>
                {partner.featured && <span className="admin-featured-badge"><Sparkles size={13} />Featured</span>}
              </div>
              <h3>{partner.name}</h3>
              <p className="admin-partner-location"><MapPin size={15} />{partner.location}, Melbourne</p>
              <p className="admin-partner-description">{partner.description ?? partner.specialty + '. A welcoming space for thoughtful movement and everyday progress.'}</p>
              <div className="admin-partner-actions">
                <button type="button" className="ma-btn-soft" onClick={() => setSelected(partner)}>View profile <Eye size={15} /></button>
                {partner.status === 'awaiting_review' ? <button type="button" className="ma-btn-plum" onClick={() => onApprovePartner(partner.id)}>Approve <Check size={15} /></button> : <button type="button" className="ma-btn-soft" onClick={() => onToggleFeature(partner.id)}>{partner.featured ? 'Unfeature' : 'Feature'} <Sparkles size={15} /></button>}
              </div>
            </div>
          </article>
        ))}
      </section>

      {filtered.length === 0 && <section className="ma-card admin-empty"><Search size={21} /><h3>No studios found</h3><p>Try another studio name or suburb.</p></section>}

      <aside className="admin-partner-note"><ShieldCheck size={20} /><p>Approvals and featured placement update the shared User directory. This is a simulated review workflow, not a real partner onboarding service.</p><span>{pendingCount} awaiting review</span></aside>

      {selected && <div className="ma-modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="ma-modal admin-partner-modal" role="dialog" aria-modal="true" aria-label={`${selected.name} profile`} onClick={(event) => event.stopPropagation()}><button type="button" className="ma-icon-circle-btn admin-modal-close" aria-label="Close profile" onClick={() => setSelected(null)}>×</button><img src={selected.image} alt={`${selected.name} studio`} /><span className={`ma-pill-status ${selected.status === 'approved' ? 'approved' : 'pending'}`}><BadgeCheck size={14} />{selected.status === 'approved' ? 'Approved demo partner' : 'Awaiting review'}</span><h3>{selected.name}</h3><p className="admin-partner-location"><MapPin size={15} />{selected.location}, Melbourne · {selected.specialty}</p><p>{selected.description ?? 'A welcoming space for thoughtful movement and everyday progress.'}</p><div className="admin-modal-meta">{selected.classesPerWeek} sessions per week {selected.featured ? '· Featured in the directory' : ''}</div>{selected.status === 'awaiting_review' && <button className="ma-btn-plum" type="button" onClick={() => { onApprovePartner(selected.id); setSelected(null); }}>Approve partner <Check size={15} /></button>}</section></div>}
    </div>
  );
}
