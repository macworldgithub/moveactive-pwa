import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Copy,
  ChevronRight,
  ClipboardCheck,
  HelpCircle,
  Link2,
  Play,
  ShoppingBag,
  Store,
  Users,
  UsersRound,
} from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { ASSETS } from '../assets/images';
import { AdminAttribution, AdminContent, WorkspacePageHeader } from './AdminContent';
import { Modal } from './Modal';
import type { ActivityEntry, DemoOrder, MovementClass, OrderStatus, PartnerStudio, StudioTab } from '../types/demo';

interface StudioViewProps {
  activeTab: StudioTab;
  classes: MovementClass[];
  activities: ActivityEntry[];
  demoOrders: number;
  demoSessionsCompleted: number;
  onSelectTab: (tab: StudioTab) => void;
  onUpdatePartnerProfile: (profile: StudioProfile) => void;
  partner: PartnerStudio;
  orders: DemoOrder[]; onStatusChange: (id: string, status: OrderStatus) => void;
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
      await navigator.clipboard.writeText('CORE10');
    } catch {
      onSelectTab('referrals'); return;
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
        {visibleActivities.length ? <div className="ma-activity-list">{visibleActivities.map((item) => <div className="ma-activity-item" key={item.id}><div className="ma-activity-left"><div className="ma-activity-icon-box" aria-hidden="true">{item.orderId ? <ShoppingBag size={17} strokeWidth={1.75} /> : item.title.toLowerCase().includes('session') ? <CheckCircle2 size={17} strokeWidth={1.75} /> : <Store size={17} strokeWidth={1.75} />}</div><div className="ma-activity-main"><span className="ma-activity-title">{item.title}</span><span className="ma-activity-meta">{item.detail} · {item.timestampLabel}</span></div></div><span className="ma-role-chip">{item.orderId ? 'Order' : item.source ? 'Interaction' : item.perspective.charAt(0).toUpperCase() + item.perspective.slice(1)}</span></div>)}</div> : <div className="ma-empty-state"><div className="ma-empty-icon-box" aria-hidden="true"><ArrowRight size={20} /></div><h4 className="ma-empty-title">A fresh start</h4><p className="ma-empty-copy">Complete a session, update a partner or place a demo order. Your shared activity will appear here.</p></div>}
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
      <StudioPageHeader eyebrow="YOUR STUDIO, CONNECTED" title={<>Your studio profile.</>} subtitle="Introduce your space to the MoveActive community." />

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
          <p className="studio-public-note">Approval of profile edits is simulated. Saving applies changes immediately; no real administrator or external system is contacted.</p>
        </div>
      </article>
    </div>
  );
}


function StudioReferrals({ studioName }: { studioName: string }) {
  const [copied, setCopied] = useState('');
  const [copyError, setCopyError] = useState(false);
  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      setCopyError(false);
    } catch {
      setCopyError(true);
      setCopied('');
    }
  };
  const items = [
    { label: 'YOUR STUDIO CODE', name: studioName, code: 'CORE10', icon: Store },
    { label: 'YOUR INSTRUCTOR CODE', name: 'Mia Chen', code: 'MIA10', icon: Users },
  ];

  return (
    <div className="ma-stack studio-referrals-page">
      <WorkspacePageHeader
        studio
        title="Referrals."
        subtitle="Share your studio. Follow the connection."
      />

      <section className="referral-intro-card" aria-label="About referral codes">
        <Link2 size={21} strokeWidth={1.75} className="referral-intro-icon" aria-hidden="true" />
        <div className="referral-intro-body">
          <h2>A small code. A meaningful connection.</h2>
          <p>
            Copy a seeded referral code, then apply it in the User shop before demo checkout. It
            becomes that demo order’s source — no real discount, commission or payout is
            calculated.
          </p>
        </div>
      </section>

      <section className="referral-grid" aria-label="Referral codes">
        {items.map(({ label, name, code, icon: Icon }) => (
          <article className="ma-card referral-card" key={code}>
            <div className="referral-card-top">
              <Icon size={20} strokeWidth={1.65} className="referral-card-icon" aria-hidden="true" />
              <span className="ma-tag-pill">Seeded demo code</span>
            </div>

            <div className="ma-eyebrow referral-eyebrow">{label}</div>
            <h2 className="ma-card-title referral-name">{name}</h2>

            <div className="referral-code">
              <code>{code}</code>
              <button
                type="button"
                className="icon-btn referral-inline-copy"
                aria-label={`Copy ${code}`}
                onClick={() => void copy(code)}
              >
                {copied === code ? <ClipboardCheck size={19} /> : <Copy size={19} strokeWidth={1.75} />}
              </button>
            </div>

            <p className="referral-caption">Tracks a source label in shared demo checkout.</p>

            <button type="button" className="ma-btn-soft referral-copy-btn" onClick={() => void copy(code)}>
              <span>{copied === code ? 'Code copied' : 'Copy referral code'}</span>
              {copied === code ? <ClipboardCheck size={15} /> : <Copy size={15} strokeWidth={1.75} />}
            </button>
          </article>
        ))}
      </section>

      {(copyError || copied) && (
        <div className="referral-copy-status" role="status">
          {copyError ? 'Clipboard unavailable. Select and copy the code above.' : `${copied} copied to your clipboard`}
        </div>
      )}

      <aside className="simulation-note referral-test-note">
        <HelpCircle size={19} strokeWidth={1.7} aria-hidden="true" />
        <span>
          To test: switch to User → Shop → add an essential → apply the code in the bag → complete
          demo checkout. Return to Reports to see the recorded source.
        </span>
      </aside>
    </div>
  );
}
function StudioInstructors({ studioName }: { studioName: string }) {
  const [instructor, setInstructor] = useState({ name: 'Mia Chen', focus: 'Reformer & mat Pilates instructor', introduction: 'Thoughtful movement, a little challenge and plenty of encouragement. Mia’s classes make space for every body and every starting point.' });
  const [draft, setDraft] = useState(instructor);
  const [editing, setEditing] = useState(false);
  return <div className="ma-stack"><WorkspacePageHeader studio title="Instructors." subtitle="The people who make movement feel good." /><p className="studio-content-note">Edit this instructor profile to preview changes locally. The shared session catalogue stays the same.</p><article className="ma-card studio-instructor-profile"><img src={ASSETS.instructor} alt="Pilates instructor Mia Chen demonstrating a stretch" /><div className="dialog-copy"><span className="ma-tag-pill">Seeded instructor</span><h2>{instructor.name}</h2><p>{instructor.focus}</p><p>{instructor.introduction}</p><p className="inline-icon"><Store size={16} />{studioName} <span>· 3 seeded sessions</span></p><button className="ma-btn-soft" onClick={() => { setDraft(instructor); setEditing(true); }}>Edit local preview <ArrowRight size={16} /></button><small>Local preview edits reset when this portal is unmounted. No real instructor account is created.</small></div></article>{editing && <Modal title="Mia’s local profile preview" onClose={() => setEditing(false)}><form className="dialog-copy" onSubmit={e => { e.preventDefault(); if (!draft.name.trim() || !draft.focus.trim()) return; setInstructor(draft); setEditing(false); }}><h2>Mia’s local profile preview</h2><p>Local preview only. This does not update the shared session catalogue or a real instructor account.</p><label className="dialog-field">Display name<input required maxLength={80} value={draft.name} onChange={e => setDraft(d => ({ ...d, name: e.target.value }))} /></label><label className="dialog-field">Teaching focus<input required maxLength={160} value={draft.focus} onChange={e => setDraft(d => ({ ...d, focus: e.target.value }))} /></label><label className="studio-field full-width">Introduction<textarea required rows={5} maxLength={1200} value={draft.introduction} onChange={e => setDraft(d => ({ ...d, introduction: e.target.value }))} /></label><button className="ma-btn-plum" type="submit">Apply to local preview <CheckCircle2 size={16} /></button></form></Modal>}</div>;
}
export function StudioView(props: StudioViewProps) {
  const { activeTab, classes, partner, onUpdatePartnerProfile, onTogglePublished, orders, activities } = props;
  const [profile, setProfile] = useState<StudioProfile>({ name: partner.name, suburb: partner.location, about: partner.description || '' });
  const [profileIsDirty, setProfileIsDirty] = useState(false);
  if (activeTab === 'overview') return <StudioOverview {...props} />;
  if (activeTab === 'profile') return <StudioProfileScreen profile={profile} isDirty={profileIsDirty} onChange={(field, value) => { setProfile(p => ({ ...p, [field]: value })); setProfileIsDirty(true); }} onSave={() => { onUpdatePartnerProfile({ name: profile.name.trim(), suburb: profile.suburb.trim(), about: profile.about.trim() }); setProfileIsDirty(false); }} />;
  if (activeTab === 'instructors') return <StudioInstructors studioName={partner.name} />;
  if (activeTab === 'content') return <AdminContent studio classes={classes.filter(c => c.partnerId === partner.id)} onTogglePublished={onTogglePublished} />;
  if (activeTab === 'referrals') return <StudioReferrals studioName={partner.name} />;
  return <AdminAttribution studio orders={orders} activities={activities} />;
}
