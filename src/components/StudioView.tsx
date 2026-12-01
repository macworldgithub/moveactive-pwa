import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Copy,
  ChevronRight,
  ClipboardCheck,
  Link2,
  Play,
  ShoppingBag,
  Store,
  UsersRound,
} from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { ASSETS, photo } from '../assets/images';
import { DEMO_PRODUCTS } from '../data/demoData';
import { AdminContent } from './AdminContent';
import { AdminWorkspacePage } from './AdminWorkspacePage';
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

function StudioPageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: ReactNode; subtitle: string }) {
  return (
    <section className="ma-page-header">
      <div className="ma-eyebrow">{eyebrow}</div>
      <div className="ma-title-row">
        <h1 className="ma-display-title">{title}</h1>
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
}: Pick<StudioViewProps, 'activities' | 'demoOrders' | 'demoSessionsCompleted' | 'onSelectTab'>) {
  const [copied, setCopied] = useState(false);
  const visibleActivities = activities.slice(0, 4);

  const shareReferral = async () => {
    try {
      await navigator.clipboard?.writeText('CORE10');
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
          <h1 className="ma-display-title">Good things are moving.</h1>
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
          <button type="button" className="ma-white-cta" onClick={() => onSelectTab('profile')}><span>Edit your profile</span><ArrowRight size={16} /></button>
        </div>
        <div className="ma-curated-media"><img src={ASSETS.curatedStudio} alt="A warm, quiet movement studio" /></div>
      </section>

      <section className="ma-card studio-activity-card">
        <h3 className="ma-card-title">A little activity</h3>
        <p className="ma-card-subtitle">Actions recorded in the shared demo</p>
        <button type="button" className="ma-text-link" onClick={() => onSelectTab('reports')}><span>View all</span><ArrowRight size={15} /></button>
        {visibleActivities.length ? <div className="ma-activity-list">{visibleActivities.map((item) => <div className="ma-activity-item" key={item.id}><div className="ma-activity-main"><span className="ma-activity-title">{item.title}</span><span className="ma-activity-meta">{item.detail} · {item.timestampLabel}</span></div><span className="ma-role-chip">{item.perspective}</span></div>)}</div> : <div className="ma-empty-state"><div className="ma-empty-icon-box" aria-hidden="true"><ArrowRight size={20} /></div><h4 className="ma-empty-title">A fresh start</h4><p className="ma-empty-copy">Complete a session, update a partner or place a demo order. Your shared activity will appear here.</p></div>}
      </section>

      <section className="ma-card studio-next-step">
        <h3 className="ma-card-title">Your next little step</h3>
        <p className="ma-card-subtitle">Manage your studio’s demo presence</p>
        <div className="studio-step-list">
          <button type="button" className="studio-step" onClick={() => onSelectTab('profile')}><Store size={19} /><span><strong>Review your studio profile</strong><small>Make your first impression count</small></span><ChevronRight size={19} /></button>
          <button type="button" className="studio-step" onClick={() => onSelectTab('content')}><Play size={19} /><span><strong>Give a draft its moment</strong><small>Review and publish a seeded session</small></span><ChevronRight size={19} /></button>
          <button type="button" className="studio-step" onClick={() => void shareReferral()}><Link2 size={19} /><span><strong>{copied ? 'Referral code copied' : 'Share a little movement'}</strong><small>{copied ? 'CORE10 is ready to share' : 'Copy your studio referral code'}</small></span>{copied ? <ClipboardCheck size={18} /> : <ChevronRight size={19} />}</button>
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
        <div className="studio-public-photo"><img src={ASSETS.curatedStudio} alt="A member practising reformer Pilates at Core Collective" /></div>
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

function StudioReferrals() {
  const [copyStatus, setCopyStatus] = useState('');
  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus(code + ' copied');
    } catch {
      setCopyStatus('Copy unavailable. Select the referral code to copy it.');
    }
  }
  return <div className="ma-stack">
    <StudioPageHeader eyebrow="GROW YOUR COMMUNITY" title="Referrals." subtitle="Invite your people to find their next favourite way to move." />
    <section className="ma-card"><h2 className="ma-card-title">A small code. A meaningful connection.</h2><p className="ma-card-subtitle">Share a demo referral code with your movement community.</p></section>
    {([['Core Collective', 'CORE10'], ['Mia Chen', 'MIA10']] as const).map(([name, code]) => <section className="ma-card studio-referral-card" key={code}>
      <h2 className="ma-card-title">{name}</h2>
      <div className="studio-referral-code"><span>{code}</span><button type="button" aria-label={'Copy ' + code} onClick={() => void copy(code)}><Copy size={17} /> Copy referral code</button></div>
    </section>)}
    <p role="status">{copyStatus}</p>
  </div>;
}

function StudioInstructors() {
  const [editing, setEditing] = useState(false);
  const [focus, setFocus] = useState('Reformer Pilates · Foundations');
  const [draft, setDraft] = useState(focus);
  return <div className="ma-stack">
    <StudioPageHeader eyebrow="YOUR PEOPLE" title="Instructors." subtitle="The people who make every class feel like your space." />
    <section className="ma-card">
      <div className="ma-queue-left"><div className="ma-queue-thumb"><img src={photo('instructor.jpg', ASSETS.studioReformer)} alt="" /></div>
        <div><h2 className="ma-card-title">Mia Chen</h2><p className="ma-card-subtitle">{focus}</p></div>
      </div>
      {editing ? <form className="ma-stack studio-profile-form" onSubmit={(event) => { event.preventDefault(); setFocus(draft.trim()); setEditing(false); }}>
        <label className="studio-field">Specialty<input value={draft} onChange={(event) => setDraft(event.target.value)} required /></label>
        <div className="studio-content-actions"><button className="ma-btn-plum" type="submit" disabled={!draft.trim()}>Save local preview</button><button className="ma-btn-soft" type="button" onClick={() => setEditing(false)}>Cancel</button></div>
      </form> : <button className="ma-btn-soft" type="button" onClick={() => { setDraft(focus); setEditing(true); }}>Edit local preview</button>}
    </section>
  </div>;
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

  if (activeTab === 'instructors') return <StudioInstructors />;

  if (activeTab === 'content') {
    return <AdminContent studio classes={classes.filter((item) => item.studioName === 'Mia Chen')} onTogglePublished={onTogglePublished} />;
  }

  if (activeTab === 'referrals') return <StudioReferrals />;

  if (activeTab === 'reports') return <AdminWorkspacePage tab="attribution" activities={props.activities} studio />;

  if (activeTab === 'schedule') {
    return <div className="ma-stack"><StudioPageHeader eyebrow="STUDIO SCHEDULE" title={<>Weekly<br />rhythm.</>} subtitle="Host a demo session to update shared community activity." />{classes.map((item) => <article key={item.id} className="ma-partner-card"><div className="ma-queue-left"><div className="ma-queue-thumb"><img src={item.image} alt={item.title} /></div><div className="ma-queue-info"><h3 className="ma-queue-name">{item.title}</h3><p className="ma-queue-meta">{item.modality} · {item.durationMin} min · {item.level}</p></div></div><button type="button" className="ma-btn-plum" onClick={() => onCompleteSession(item.title)}><CheckCircle2 size={15} /><span>Log session</span></button></article>)}</div>;
  }

  return <div className="ma-stack"><StudioPageHeader eyebrow="STUDIO MERCHANDISE" title={<>Tactile<br />essentials.</>} subtitle={`${demoOrders} demo orders · Place a demo order to update the shared studio activity.`} />{DEMO_PRODUCTS.map((product) => <article key={product.id} className="ma-partner-card"><div className="ma-queue-left"><div className="ma-queue-thumb"><img src={product.image} alt={product.name} /></div><div className="ma-queue-info"><h3 className="ma-queue-name">{product.name}</h3><p className="ma-queue-meta">{product.subtitle} · {product.priceLabel}</p></div></div><button type="button" className="ma-btn-plum" onClick={() => onPlaceDemoOrder(product.name)}><ShoppingBag size={15} /><span>Demo order</span></button></article>)}<section className="ma-card"><h3 className="ma-card-title">Sessions completed</h3><p className="ma-card-subtitle">{demoSessionsCompleted} sessions recorded across this demo.</p><button type="button" className="ma-text-link" onClick={() => onSelectTab('schedule')}><span>View schedule</span><Calendar size={15} /></button></section></div>;
}
