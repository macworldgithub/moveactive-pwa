import { Check, MapPin, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { PartnerStudio } from '../types/demo';

interface AdminPartnersProps {
  partners: PartnerStudio[];
  onApprovePartner: (partnerId: string) => void;
  onToggleFeature: (partnerId: string) => void;
}

export function AdminPartners({ partners, onApprovePartner, onToggleFeature }: AdminPartnersProps) {
  const [query, setQuery] = useState('');
  const [profileId, setProfileId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const profile = partners.find((partner) => partner.id === profileId);
  const filtered = partners.filter((partner) =>
    (partner.name + ' ' + partner.location).toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (profile && !dialog.current?.open) dialog.current?.showModal();
  }, [profile]);

  return (
    <div className="ma-stack">
      <section className="ma-page-header">
        <div className="ma-eyebrow">THE PARTNER PERSPECTIVE</div>
        <div className="ma-title-row">
          <h1 className="ma-display-title">Partners.</h1>
          <span className="ma-status-pill"><span className="ma-dot-sage" aria-hidden="true" />Admin demo</span>
        </div>
        <p className="ma-page-subtitle">Good studios. Great people. A growing community.</p>
      </section>
      <label className="studio-search"><Search size={18} /><input type="search" aria-label="Search partners" placeholder="Search studios or suburbs" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <p className="ma-card-subtitle">Seeded partner directory</p>
      <section className="ma-content-grid" aria-label="Partner directory">
        {filtered.map((partner) => (
          <article key={partner.id} className="ma-media-card">
            <div className="ma-media-cover"><img src={partner.image} alt={partner.name + ' studio space'} /></div>
            <div className="ma-media-body">
              <div className="studio-content-badges">
                <span className={'ma-pill-status ' + (partner.status === 'approved' ? 'approved' : 'pending')}>{partner.status === 'approved' ? 'Approved' : 'Awaiting review'}</span>
                {partner.featured && <span className="ma-pill-status approved">Featured</span>}
              </div>
              <h3 className="ma-queue-name">{partner.name}</h3>
              <p className="ma-queue-meta"><MapPin size={13} /> {partner.location}, Melbourne · {partner.specialty}</p>
              <div className="studio-content-actions">
                <button type="button" className="ma-btn-soft" onClick={() => setProfileId(partner.id)}>View profile</button>
                {partner.status === 'awaiting_review' ? (
                  <button type="button" className="ma-btn-plum" onClick={() => onApprovePartner(partner.id)}>Approve <Check size={15} /></button>
                ) : (
                  <button type="button" className="ma-btn-soft" aria-pressed={!!partner.featured} onClick={() => onToggleFeature(partner.id)}><Sparkles size={14} /> {partner.featured ? 'Unfeature' : 'Feature'}</button>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>
      {!filtered.length && <p>No partners match your search.</p>}
      <dialog ref={dialog} className="member-dialog" aria-labelledby="partner-profile-title" onClose={() => setProfileId(null)}>
        {profile && <div className="member-dialog-body">
          <button type="button" className="member-close" aria-label="Close profile" onClick={() => dialog.current?.close()}><X size={18} /></button>
          <img className="member-detail-image" src={profile.image} alt="" />
          <h2 id="partner-profile-title">{profile.name}</h2>
          <p>{profile.location}, Melbourne · {profile.specialty}</p><p>{profile.classesPerWeek} classes per week</p>
        </div>}
      </dialog>
    </div>
  );
}
