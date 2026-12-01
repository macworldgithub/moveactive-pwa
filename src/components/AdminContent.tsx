import { ExternalLink, Eye, Search, X } from 'lucide-react';
import { useState } from 'react';
import type { MovementClass } from '../types/demo';

export function AdminContent({
  classes,
  onTogglePublished,
  studio = false,
}: {
  classes: MovementClass[];
  studio?: boolean;
  onTogglePublished: (classId: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [preview, setPreview] = useState<MovementClass | null>(null);
  const content = classes.filter((item) => {
    const matchesQuery = `${item.title} ${item.studioName} ${item.modality}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'all' || (filter === 'published' ? item.published : !item.published);
    return matchesQuery && matchesFilter;
  });

  return (
    <div className="ma-stack studio-content-page">
      <section className="ma-page-header">
        <p className="ma-eyebrow">{studio ? 'YOUR STUDIO, CONNECTED' : 'THE PARTNER PERSPECTIVE'}</p>
        <div className="ma-title-row"><h1 className="ma-display-title">Content.</h1><span className="ma-status-pill">{studio ? 'Studio' : 'Admin'} demo</span></div>
        <p className="ma-page-subtitle">Thoughtful movement, ready to be discovered.</p>
      </section>
      <section className="studio-content-tools" aria-label="Search studio content">
        <label className="studio-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sessions or instructors" aria-label="Search sessions or instructors" /></label>
        <select className="studio-content-filter" value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)} aria-label="Filter content by publication status">
          <option value="all">All content</option><option value="published">Published</option><option value="draft">Drafts</option>
        </select>
        <p className="studio-content-note">Seeded content library · Publishing changes the shared User experience immediately. Video playback and uploads are not connected.</p>
      </section>

      {content.length ? <section className="studio-content-list" aria-label="Studio content library">{content.map((item) => <article className="studio-content-card" key={item.id}>
        <div className="studio-content-cover"><img src={item.image} alt="" /><button className="studio-preview-orb" type="button" aria-label={`Preview ${item.title}`} onClick={() => setPreview(item)}><Eye size={22} /></button><span className="studio-content-duration">{item.durationMin} min · seeded</span></div>
        <div className="studio-content-body">
          <div className="studio-content-badges"><span className={`ma-pill-status ${item.published ? 'approved' : 'pending'}`}>{item.published ? 'Published' : 'Draft'}</span>{item.premium && <span className="studio-premium"><span>✧</span> Premium</span>}</div>
          <h3>{item.title}</h3>
          <p className="studio-content-byline">{item.studioName} · {item.modality}</p>
          {!!item.essentials?.length && <div className="studio-essentials"><span className="ma-eyebrow">TAGGED ESSENTIALS</span>{item.essentials.map((essential) => <div className="studio-essential" key={`${item.id}-${essential.name}`}><img src={essential.image} alt="" /><span><strong>{essential.name}</strong><small>{essential.variant}</small></span></div>)}</div>}
          <div className="studio-content-actions"><button type="button" className="ma-btn-soft" onClick={() => setPreview(item)}>Preview <Eye size={15} /></button><button type="button" className={item.published ? 'ma-btn-soft' : 'ma-btn-plum'} onClick={() => onTogglePublished(item.id)}>{item.published ? <>Unpublish <X size={15} /></> : <>Publish <ExternalLink size={15} /></>}</button></div>
        </div>
      </article>)}</section> : <section className="ma-card studio-content-empty"><Search size={22} /><h3>No sessions found</h3><p>Try another title, instructor or content filter.</p></section>}

      {preview && <div className="ma-modal-backdrop" role="presentation" onClick={() => setPreview(null)}><section className="ma-modal studio-preview-modal" role="dialog" aria-modal="true" aria-labelledby="studio-preview-title" onClick={(event) => event.stopPropagation()}><div className="ma-modal-head"><h3 className="ma-card-title" id="studio-preview-title">Session preview</h3><button type="button" className="ma-icon-circle-btn" onClick={() => setPreview(null)} aria-label="Close preview"><X size={18} /></button></div><img className="studio-preview-image" src={preview.image} alt="" /><span className="ma-pill-status approved">{preview.published ? 'Published' : 'Draft'} · {preview.durationMin} min</span><h4>{preview.title}</h4><p>{preview.studioName} · {preview.modality}</p><small>Video playback is not connected in this demo.</small></section></div>}
    </div>
  );
}
