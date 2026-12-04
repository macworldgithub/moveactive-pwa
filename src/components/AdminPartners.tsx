import { BadgeCheck, Check, Eye, MapPin, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { PartnerStudio } from '../types/demo';
import { Modal } from './Modal';
import { WorkspacePageHeader } from './AdminContent';
interface AdminPartnersProps { partners: PartnerStudio[]; onApprovePartner: (id: string) => void; onToggleFeature: (id: string) => void; }
export function AdminPartners({ partners, onApprovePartner, onToggleFeature }: AdminPartnersProps) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = partners.find(p => p.id === selectedId);
  const filtered = useMemo(() => partners.filter(p => `${p.name} ${p.location} ${p.specialty}`.toLowerCase().includes(query.trim().toLowerCase())), [partners, query]);
  return <div className="ma-stack admin-partners-page"><WorkspacePageHeader title="Partners." subtitle="Good studios. Great people. A growing community." /><section className="admin-partner-tools"><label className="studio-search"><Search size={20} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search studios or suburbs" aria-label="Search studios or suburbs" /></label><span className="ma-tag-pill">Seeded partner directory</span></section><section className="admin-partner-grid" aria-label="Partner directory">{filtered.map(p => <article className="admin-partner-card" key={p.id}><div className="admin-partner-cover"><img src={p.image} alt={`${p.name} studio`} /></div><div className="admin-partner-body"><div className="admin-partner-badges"><span className={`ma-pill-status ${p.status === 'approved' ? 'approved' : 'pending'}`}>{p.status === 'approved' ? 'Approved' : 'Awaiting review'}</span>{p.featured && <span className="admin-featured-badge"><Sparkles size={14} />Featured</span>}</div><h3>{p.name}</h3><p className="admin-partner-location"><MapPin size={15} />{p.location}, Melbourne</p><p className="admin-partner-description">{p.description}</p><div className="admin-partner-actions"><button className="ma-btn-soft" onClick={() => setSelectedId(p.id)}>View profile <Eye size={16} /></button>{p.status === 'awaiting_review' ? <button className="ma-btn-plum" onClick={() => onApprovePartner(p.id)}>Approve <Check size={16} /></button> : <button className="ma-btn-soft" onClick={() => onToggleFeature(p.id)}>{p.featured ? 'Unfeature' : 'Feature'} <Sparkles size={16} /></button>}</div></div></article>)}</section>{!filtered.length && <section className="ma-card admin-empty"><Search size={24} /><h3>No studios found</h3><p>Try another studio name or suburb.</p><button className="ma-btn-soft" onClick={() => setQuery('')}>Clear search</button></section>}<aside className="admin-partner-note"><ShieldCheck size={23} /><p>Approvals and featured placement update the shared User directory. This is a simulated review workflow, not a real partner onboarding service.</p></aside>{selected && <Modal title={`${selected.name} profile`} onClose={() => setSelectedId(null)}><img className="studio-detail-photo" src={selected.image} alt={`${selected.name} studio`} /><div className="dialog-copy"><span className={`ma-pill-status ${selected.status === 'approved' ? 'approved' : 'pending'}`}><BadgeCheck size={15} />{selected.status === 'approved' ? 'Approved demo partner' : 'Awaiting review'}</span><h2>{selected.name}</h2><p className="inline-icon"><MapPin size={16} />{selected.location}, Melbourne</p><p>{selected.specialty}</p><p>{selected.description}</p><small>{selected.classesPerWeek} sessions per week · Seeded partner profile</small>{selected.status === 'awaiting_review' ? <button className="ma-btn-plum" onClick={() => onApprovePartner(selected.id)}>Approve partner <Check size={16} /></button> : <button className="ma-btn-soft" onClick={() => onToggleFeature(selected.id)}>{selected.featured ? 'Unfeature' : 'Feature'} <Sparkles size={16} /></button>}</div></Modal>}</div>;
}





<<<<<<< HEAD




=======
>>>>>>> 388ab0e3c05df12c07c23e89109639af01a40d0e
