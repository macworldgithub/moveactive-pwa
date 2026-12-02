import { useEffect, useRef } from 'react';
import { BarChart3, FileText, LayoutGrid, Link2, Play, Sparkles, Settings, ShieldCheck, ShoppingBag, Store, UsersRound } from 'lucide-react';
import { ASSETS } from '../assets/images';
import type { AdminTab, Perspective, StudioTab } from '../types/demo';
const ADMIN = [{ id: 'overview', label: 'Overview', icon: LayoutGrid }, { id: 'partners', label: 'Partners', icon: Store }, { id: 'content', label: 'Content', icon: Play }, { id: 'orders', label: 'Orders', icon: ShoppingBag }, { id: 'attribution', label: 'Attribution', icon: BarChart3 }, { id: 'settings', label: 'Settings', icon: Settings }] as const;
const STUDIO = [{ id: 'overview', label: 'Overview', icon: LayoutGrid }, { id: 'profile', label: 'Profile', icon: Store }, { id: 'instructors', label: 'Instructors', icon: UsersRound }, { id: 'content', label: 'Content', icon: FileText }, { id: 'referrals', label: 'Referrals', icon: Link2 }, { id: 'reports', label: 'Reports', icon: BarChart3 }] as const;
export function WorkspaceHeader({ perspective, adminTab, studioTab, pendingReviewCount, onSelectAdminTab, onSelectStudioTab, studioName = 'Core Collective' }: { perspective: Perspective; adminTab: AdminTab; studioTab: StudioTab; pendingReviewCount: number; onSelectAdminTab: (tab: AdminTab) => void; onSelectStudioTab: (tab: StudioTab) => void; studioName?: string }) {
  const nav = useRef<HTMLElement>(null);
  const active = perspective === 'admin' ? adminTab : studioTab;
  useEffect(() => { const button = nav.current?.querySelector<HTMLButtonElement>('[aria-current="page"]'); if (button && nav.current && innerWidth < 1024) { const left = button.offsetLeft - nav.current.offsetLeft; if (left < nav.current.scrollLeft || left + button.offsetWidth > nav.current.scrollLeft + nav.current.clientWidth) nav.current.scrollTo({ left: Math.max(0, left - 20), behavior: 'smooth' }); } }, [active]);
  return <aside className="ma-workspace-header" aria-label="Workspace navigation"><div className="ma-workspace-inner"><button className="wordmark-button" aria-label="MoveActive workspace overview" onClick={() => perspective === 'admin' ? onSelectAdminTab('overview') : onSelectStudioTab('overview')}><img className="brand-logo" src={ASSETS.logo} alt="MoveActive" /></button><div className="ma-workspace-row"><div className="ma-workspace-badge">{perspective === 'admin' ? <ShieldCheck size={23} /> : <Store size={23} />}</div><div><div className="ma-workspace-name">{perspective === 'admin' ? 'Partner workspace' : studioName}</div><div className="ma-workspace-sub">{perspective === 'admin' ? 'Administration' : 'Studio workspace'} · Demo</div></div></div>{perspective === 'admin' && adminTab === 'overview' && <p className="workspace-nav-title">YOUR WORKSPACE</p>}<nav ref={nav} className="ma-subnav-wrap" aria-label={`${perspective === 'admin' ? 'Admin' : 'Studio'} workspace navigation`}>{(perspective === 'admin' ? ADMIN : STUDIO).map(({ id, label, icon: Icon }) => <button key={id} className={`ma-subnav-tab ${active === id ? 'active' : ''}`} aria-current={active === id ? 'page' : undefined} onClick={() => perspective === 'admin' ? onSelectAdminTab(id as AdminTab) : onSelectStudioTab(id as StudioTab)}><Icon size={18} strokeWidth={1.6} /><span>{label}</span>{id === 'partners' && pendingReviewCount > 0 && <span className="ma-tab-badge" aria-label={`${pendingReviewCount} seeded partners awaiting review`}>{pendingReviewCount}</span>}</button>)}</nav>
      <div className="workspace-sidebar-bottom">
        <div className="workspace-connection">
          <Sparkles size={17} aria-hidden="true" />
          <div><strong>A connected demo</strong><p>Changes here carry through to the User experience. Nothing is sent to a real service.</p></div>
        </div>
        <div className="workspace-identity">
          <span aria-hidden="true">{perspective === 'studio' ? 'CC' : 'MA'}</span>
          <div><strong>{perspective === 'studio' ? 'Studio team' : 'MoveActive team'}</strong><small>Simulated workspace</small></div>
        </div>
      </div>
    </div></aside>;
}
