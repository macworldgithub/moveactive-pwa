import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Calendar,
  CheckCircle2,
  Copy,
  ChevronRight,
  ClipboardCheck,
  Eye,
  ExternalLink,
  Link2,
  Play,
  Search,
  ShoppingBag,
  Store,
  UsersRound,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { ASSETS } from '../assets/images';
import { DEMO_PRODUCTS } from '../data/demoData';
import type { ActivityEntry, MovementClass, StudioTab } from '../types/demo';

interface StudioViewProps {
  activeTab: StudioTab;
  classes: MovementClass[];
  activities: ActivityEntry[];
  demoOrders: number;
  demoSessionsCompleted: number;
  onSelectTab: (tab: StudioTab) => void;
  onUpdatePartnerProfile: () => void;
  onPlaceDemoOrder: (productName: string) => void;
  onCompleteSession: (classTitle: string) => void;
  onTogglePublished: (classId: string) => void;
}

const WEEK = [
  { day: 'Mon', height: 42 },
  { day: 'Tue', height: 67 },
  { day: 'Wed', height: 53 },
  { day: 'Thu', height: 83 },
  { day: 'Fri', height: 60 },
  { day: 'Sat', height: 100, peak: true },
  { day: 'Sun', height: 76 },
];

const INSTRUCTORS = [
  { name: 'Mia Chen', focus: 'Reformer Pilates · Foundations', image: ASSETS.studioReformer },
  { name: 'Sophie Hart', focus: 'Slow flow · Breathwork', image: ASSETS.studioBreath },
  { name: 'Alex Morgan', focus: 'Mobility · Recovery', image: ASSETS.curatedStudio },
];
function StudioPageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: ReactNode; subtitle: string }) {
  return (
    <section className="ma-page-header">
      <div className="ma-eyebrow">{eyebrow}</div>
      <div className="ma-title-row">
        <h2 className="ma-display-title">{title}</h2>
        <span className="ma-status-pill"><span className="ma-dot-sage" aria-hidden="true" />Studio demo</span>
      </div>
      <p className="ma-page-subtitle">{subtitle}</p>
    </section>
  );
}

function StudioOverview({
  activities,
  demoOrders,
  demoSessionsCompleted,
  onSelectTab,
  onUpdatePartnerProfile,
}: Pick<StudioViewProps, 'activities' | 'demoOrders' | 'demoSessionsCompleted' | 'onSelectTab' | 'onUpdatePartnerProfile'>) {
  const [copied, setCopied] = useState(false);
  const visibleActivities = activities.slice(0, 4);

  const shareReferral = async () => {
    try {
      await navigator.clipboard?.writeText('MOVE-CORE-124');
    } catch {
      // Keep the referral action usable in browsers without clipboard permission.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="ma-stack studio-overview">
      <section className="ma-page-header studio-welcome">
        <div className="ma-eyebrow">YOUR STUDIO, CONNECTED</div>
        <div className="ma-title-row">
          <h2 className="ma-display-title">Good things<br />are moving.</h2>
          <span className="ma-status-pill"><span className="ma-dot-sage" aria-hidden="true" />Studio demo</span>
        </div>
        <p className="ma-page-subtitle">A considered view of your movement community.</p>
      </section>

      <section className="ma-kpi-grid studio-metrics" aria-label="Studio metrics">
        <article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Studio profile<br />views</span><UsersRound className="ma-kpi-icon" size={18} strokeWidth={1.7} /></div><div className="ma-kpi-value">286</div><div className="ma-kpi-caption">Seeded illustration · not live analytics</div></article>
        <article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Session starts</span><Play className="ma-kpi-icon" size={18} strokeWidth={1.7} /></div><div className="ma-kpi-value">124</div><div className="ma-kpi-caption">Seeded illustration · not live analytics</div></article>
        <article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Demo orders</span><ShoppingBag className="ma-kpi-icon" size={18} strokeWidth={1.7} /></div><div className="ma-kpi-value">{demoOrders}</div><div className="ma-kpi-caption">Shared demo state · all sources</div></article>
        <article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Demo sessions<br />completed</span><CheckCircle2 className="ma-kpi-icon" size={18} strokeWidth={1.7} /></div><div className="ma-kpi-value">{demoSessionsCompleted}</div><div className="ma-kpi-caption">Shared demo state · unique sessions</div></article>
      </section>

      <section className="ma-card studio-chart-card" aria-label="Weekly session starts">
        <h3 className="ma-card-title">Room to grow.</h3>
        <p className="ma-card-subtitle">An illustrative week of session starts</p>
        <span className="ma-tag-pill">Seeded example</span>
        <div className="ma-chart-stat-row"><span className="ma-chart-big-num">124</span><div className="ma-chart-stat-desc">illustrative session starts<br />not connected to demo activity</div></div>
        <div className="ma-chart-area" role="img" aria-label="Illustrative weekly starts, with Saturday as the busiest day">
          <div className="ma-chart-gridlines">{Array.from({ length: 5 }, (_, index) => <div className="ma-chart-line" key={index} />)}<div className="ma-chart-bars-layer">{WEEK.map((point) => <div className="ma-bar-col" key={point.day}><div className={`ma-bar ${point.peak ? 'peak' : ''}`} style={{ height: `${point.height}%` }} /></div>)}</div></div>
          <div className="ma-chart-days" aria-hidden="true">{WEEK.map((point) => <span className="ma-chart-day" key={point.day}>{point.day}</span>)}</div>
        </div>
        <div className="ma-chart-footer"><span className="ma-chart-legend"><span className="ma-dot-sage-soft" aria-hidden="true" />Seeded movement trend</span><span>Illustrative only</span></div>
      </section>

      <section className="ma-curated-card studio-feature-card" aria-label="Studio profile feature">
        <div className="ma-curated-body">
          <div><div className="ma-curated-eyebrow">MADE FOR YOUR<br />COMMUNITY</div><h3 className="ma-curated-heading">Your space.<br />A wider<br />community.</h3><p className="ma-curated-copy">Bring your studio to life with a thoughtful profile, considered classes and essentials that support every practice.</p></div>
          <button type="button" className="ma-white-cta" onClick={() => { onUpdatePartnerProfile(); onSelectTab('profile'); }}><span>Edit your profile</span><ArrowRight size={16} /></button>
        </div>
        <div className="ma-curated-media"><img src={ASSETS.curatedStudio} alt="A warm, quiet movement studio" /></div>
      </section>

      <section className="ma-card studio-activity-card">
        <h3 className="ma-card-title">A little activity</h3>
        <p className="ma-card-subtitle">Actions recorded in the shared demo</p>
        <button type="button" className="ma-text-link" onClick={() => onSelectTab('schedule')}><span>View all</span><ArrowRight size={15} /></button>
        {visibleActivities.length ? <div className="ma-activity-list">{visibleActivities.map((item) => <div className="ma-activity-item" key={item.id}><div className="ma-activity-main"><span className="ma-activity-title">{item.title}</span><span className="ma-activity-meta">{item.detail} · {item.timestampLabel}</span></div><span className="ma-role-chip">{item.perspective}</span></div>)}</div> : <div className="ma-empty-state"><div className="ma-empty-icon-box" aria-hidden="true"><ArrowRight size={20} /></div><h4 className="ma-empty-title">A fresh start</h4><p className="ma-empty-copy">Complete a session, update a partner or place a demo order. Your shared activity will appear here.</p></div>}
      </section>

      <section className="ma-card studio-next-step">
        <h3 className="ma-card-title">Your next little step</h3>
        <p className="ma-card-subtitle">Manage your studio’s demo presence</p>
        <div className="studio-step-list">
          <button type="button" className="studio-step" onClick={() => onSelectTab('profile')}><Store size={19} /><span><strong>Review your studio profile</strong><small>Make your first impression count</small></span><ChevronRight size={19} /></button>
          <button type="button" className="studio-step" onClick={() => onSelectTab('content')}><Play size={19} /><span><strong>Give a draft its moment</strong><small>Review and publish a seeded session</small></span><ChevronRight size={19} /></button>
          <button type="button" className="studio-step" onClick={() => void shareReferral()}><Link2 size={19} /><span><strong>{copied ? 'Referral code copied' : 'Share a little movement'}</strong><small>{copied ? 'MOVE-CORE-124 is ready to share' : 'Copy your studio referral code'}</small></span>{copied ? <ClipboardCheck size={18} /> : <ChevronRight size={19} />}</button>
        </div>
      </section>
    </div>
  );
}

interface StudioProfile {
  name: string;
  suburb: string;
  about: string;
}

function StudioProfileScreen({
  profile,
  isDirty,
  onChange,
  onSave,
}: {
  profile: StudioProfile;
  isDirty: boolean;
  onChange: (field: keyof StudioProfile, value: string) => void;
  onSave: () => void;
}) {
  return (
    <div className="ma-stack studio-profile-page">
      <StudioPageHeader eyebrow="YOUR STUDIO, CONNECTED" title={<>Your studio<br />profile.</>} subtitle="Introduce your space to the MoveActive community." />

      <section className="ma-card studio-profile-form">
        <h3 className="ma-card-title">Your studio, in your words</h3>
        <p className="ma-card-subtitle">These details appear in the shared studio directory.</p>
        <label className="studio-field"><span>Studio name</span><input value={profile.name} onChange={(event) => onChange('name', event.target.value)} /></label>
        <label className="studio-field"><span>Suburb</span><input value={profile.suburb} onChange={(event) => onChange('suburb', event.target.value)} /></label>
        <label className="studio-field"><span>About your space</span><textarea rows={5} value={profile.about} onChange={(event) => onChange('about', event.target.value)} /><small>A warm introduction to your space, your practice and your people.</small></label>
        <div className="studio-save-area">
          <p className={isDirty ? 'studio-save-status is-dirty' : 'studio-save-status'}>{isDirty ? 'Your changes are ready to save' : 'Your shared demo profile is up to date'}</p>
          <button type="button" className="studio-save-button" disabled={!isDirty || !profile.name.trim() || !profile.suburb.trim()} onClick={onSave}><span>Save demo profile</span><CheckCircle2 size={17} /></button>
        </div>
      </section>

      <article className="studio-public-card">
        <div className="studio-public-photo"><img src="/core-collective-studio.jpg" alt="A member practising reformer Pilates at Core Collective" /></div>
        <div className="studio-public-content">
          <span className="ma-pill-status approved"><BadgeCheck size={14} />Approved demo partner</span>
          <h3>{profile.name || 'Your studio name'}</h3>
          <p className="studio-public-meta">{profile.suburb || 'Your suburb'} · Reformer &amp; Mat Pilates</p>
          <div className="studio-public-description">{profile.about || 'Add a few words about your space and community.'}</div>
          <p className="studio-public-note">Approval of profile edits is simulated. Saving applies changes immediately; no real administrator or external system is contacted.</p>
        </div>
      </article>
    </div>
  );
}

function StudioContentLibrary({
  classes,
  onTogglePublished,
}: {
  classes: MovementClass[];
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
      <StudioPageHeader eyebrow="YOUR STUDIO, CONNECTED" title={<>Content.</>} subtitle="Thoughtful movement, ready to be discovered." />
      <section className="studio-content-tools" aria-label="Search studio content">
        <label className="studio-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sessions or instructors" aria-label="Search sessions or instructors" /></label>
        <select className="studio-content-filter" value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)} aria-label="Filter content">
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

function StudioReferrals() {
  const [copied, setCopied] = useState(false);
  const copyReferral = async () => {
    try { await navigator.clipboard?.writeText('MOVE-CORE-124'); } catch { /* Clipboard may be unavailable in a preview environment. */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };
  return <div className="ma-stack"><StudioPageHeader eyebrow="GROW YOUR COMMUNITY" title={<>Pass it<br />along.</>} subtitle="Invite your people to find their next favorite way to move." /><section className="ma-card studio-referral-card"><div className="studio-referral-icon"><Link2 size={21} /></div><h3 className="ma-card-title">Your studio referral link</h3><p className="ma-card-subtitle">Share this with your community and welcome them into MoveActive.</p><div className="studio-referral-code"><span>moveactive.app/studio/core-collective</span><button type="button" onClick={() => void copyReferral()}>{copied ? <ClipboardCheck size={17} /> : <Copy size={17} />}<span>{copied ? 'Copied' : 'Copy'}</span></button></div><p className="studio-content-note">Demo link · no external invitations are sent.</p></section><section className="ma-kpi-grid studio-referral-metrics"><article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Link visits</span><ExternalLink className="ma-kpi-icon" size={18} /></div><div className="ma-kpi-value">48</div><div className="ma-kpi-caption">Seeded illustration · not live analytics</div></article><article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">New members</span><UsersRound className="ma-kpi-icon" size={18} /></div><div className="ma-kpi-value">12</div><div className="ma-kpi-caption">Seeded illustration · not live analytics</div></article></section></div>;
}

function StudioReports({ demoOrders, demoSessionsCompleted }: { demoOrders: number; demoSessionsCompleted: number }) {
  return <div className="ma-stack"><StudioPageHeader eyebrow="A CLEARER PICTURE" title={<>Studio<br />reports.</>} subtitle="A considered look at how your community is moving." /><section className="ma-kpi-grid"><article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Profile views</span><UsersRound className="ma-kpi-icon" size={18} /></div><div className="ma-kpi-value">286</div><div className="ma-kpi-caption">Seeded illustration · this month</div></article><article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Session starts</span><Play className="ma-kpi-icon" size={18} /></div><div className="ma-kpi-value">124</div><div className="ma-kpi-caption">Seeded illustration · this month</div></article><article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Demo orders</span><ShoppingBag className="ma-kpi-icon" size={18} /></div><div className="ma-kpi-value">{demoOrders}</div><div className="ma-kpi-caption">Shared demo activity</div></article><article className="ma-kpi-card"><div className="ma-kpi-top"><span className="ma-kpi-label">Sessions completed</span><CheckCircle2 className="ma-kpi-icon" size={18} /></div><div className="ma-kpi-value">{demoSessionsCompleted}</div><div className="ma-kpi-caption">Shared demo activity</div></article></section><section className="ma-card"><div className="ma-chart-title-row"><div><h3 className="ma-card-title">Session starts</h3><p className="ma-card-subtitle">Illustrative activity this week</p></div><BarChart3 className="ma-kpi-icon" size={20} /></div><div className="studio-report-bars">{WEEK.map((day) => <div key={day.day}><span style={{ height: `${day.height}%` }} className={day.peak ? 'peak' : ''} /><small>{day.day}</small></div>)}</div><div className="studio-report-footnote">Seeded studio report · illustrative only</div></section></div>;
}

export function StudioView(props: StudioViewProps) {
  const { activeTab, classes, demoOrders, demoSessionsCompleted, onUpdatePartnerProfile, onPlaceDemoOrder, onCompleteSession, onSelectTab, onTogglePublished } = props;
  const [profile, setProfile] = useState<StudioProfile>({
    name: 'Core Collective',
    suburb: 'Prahran',
    about: 'A little space to reconnect. Thoughtful reformer and mat classes, experienced instructors and a warm welcome — wherever you are in your practice.',
  });
  const [profileIsDirty, setProfileIsDirty] = useState(false);

  if (activeTab === 'overview') return <StudioOverview {...props} />;

  if (activeTab === 'profile') {
    return <StudioProfileScreen profile={profile} isDirty={profileIsDirty} onChange={(field, value) => { setProfile((current) => ({ ...current, [field]: value })); setProfileIsDirty(true); }} onSave={() => { onUpdatePartnerProfile(); setProfileIsDirty(false); }} />;
  }

  if (activeTab === 'instructors') {
    return <div className="ma-stack"><StudioPageHeader eyebrow="YOUR PEOPLE" title={<>Meet your<br />instructors.</>} subtitle="The people who make every class feel like your space." /><section className="studio-instructor-list">{INSTRUCTORS.map((instructor) => <article className="ma-partner-card" key={instructor.name}><div className="ma-queue-left"><div className="ma-queue-thumb"><img src={instructor.image} alt="" /></div><div className="ma-queue-info"><h3 className="ma-queue-name">{instructor.name}</h3><p className="ma-queue-meta">{instructor.focus}</p></div></div><span className="ma-pill-status approved"><span className="ma-dot-sage" />Active</span></article>)}</section><section className="ma-card"><h3 className="ma-card-title">A great team, growing</h3><p className="ma-card-subtitle">Instructor profiles are seeded for this interactive studio demo.</p></section></div>;
  }

  if (activeTab === 'content') {
    return <StudioContentLibrary classes={classes} onTogglePublished={onTogglePublished} />;
  }

  if (activeTab === 'referrals') {
    return <StudioReferrals />;
  }

  if (activeTab === 'reports') {
    return <StudioReports demoOrders={demoOrders} demoSessionsCompleted={demoSessionsCompleted} />;
  }

  if (activeTab === 'schedule') {
    return <div className="ma-stack"><StudioPageHeader eyebrow="STUDIO SCHEDULE" title={<>Weekly<br />rhythm.</>} subtitle="Host a demo session to update shared community activity." />{classes.map((item) => <article key={item.id} className="ma-partner-card"><div className="ma-queue-left"><div className="ma-queue-thumb"><img src={item.image} alt={item.title} /></div><div className="ma-queue-info"><h3 className="ma-queue-name">{item.title}</h3><p className="ma-queue-meta">{item.modality} · {item.durationMin} min · {item.level}</p></div></div><button type="button" className="ma-btn-plum" onClick={() => onCompleteSession(item.title)}><CheckCircle2 size={15} /><span>Log session</span></button></article>)}</div>;
  }

  return <div className="ma-stack"><StudioPageHeader eyebrow="STUDIO MERCHANDISE" title={<>Tactile<br />essentials.</>} subtitle={`${demoOrders} demo orders · Place a demo order to update the shared studio activity.`} />{DEMO_PRODUCTS.map((product) => <article key={product.id} className="ma-partner-card"><div className="ma-queue-left"><div className="ma-queue-thumb"><img src={product.image} alt={product.name} /></div><div className="ma-queue-info"><h3 className="ma-queue-name">{product.name}</h3><p className="ma-queue-meta">{product.subtitle} · {product.priceLabel}</p></div></div><button type="button" className="ma-btn-plum" onClick={() => onPlaceDemoOrder(product.name)}><ShoppingBag size={15} /><span>Demo order</span></button></article>)}<section className="ma-card"><h3 className="ma-card-title">Sessions completed</h3><p className="ma-card-subtitle">{demoSessionsCompleted} sessions recorded across this demo.</p><button type="button" className="ma-text-link" onClick={() => onSelectTab('schedule')}><span>View schedule</span><Calendar size={15} /></button></section></div>;
}
