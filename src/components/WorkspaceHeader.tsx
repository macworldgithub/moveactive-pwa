import { BarChart3, FileText, LayoutGrid, Link2, Play, Settings, ShieldCheck, ShoppingBag, Store, UsersRound } from 'lucide-react';
import { photo } from '../assets/images';
import type { AdminTab, StudioTab } from '../types/demo';

const adminTabs = [
  ['overview', 'Overview', LayoutGrid], ['partners', 'Partners', Store], ['content', 'Content', Play],
  ['orders', 'Orders', ShoppingBag], ['attribution', 'Attribution', BarChart3], ['settings', 'Settings', Settings],
] as const;

const studioTabs = [
  ['overview', 'Overview', LayoutGrid], ['profile', 'Profile', Store], ['instructors', 'Instructors', UsersRound],
  ['content', 'Content', Play], ['referrals', 'Referrals', Link2], ['reports', 'Reports', FileText],
] as const;

type Props = { pendingReviewCount: number } & (
  { perspective: 'admin'; activeTab: AdminTab; onSelectTab: (tab: AdminTab) => void } |
  { perspective: 'studio'; activeTab: StudioTab; onSelectTab: (tab: StudioTab) => void }
);

export function WorkspaceHeader(props: Props) {
  const admin = props.perspective === 'admin';
  const logo = photo('moveactive-logo.png', '');
  const tabs = props.perspective === 'admin'
    ? adminTabs.map(([id, label, Icon]) => ({ id, label, Icon, select: () => props.onSelectTab(id) }))
    : studioTabs.map(([id, label, Icon]) => ({ id, label, Icon, select: () => props.onSelectTab(id) }));

  return (
    <aside className="ma-workspace-header">
      <div className="ma-workspace-inner">
        <button type="button" className="ma-workspace-home" aria-label="MoveActive workspace overview" onClick={() => props.onSelectTab('overview')}>
          {logo ? <img className="ma-workspace-logo" src={logo} alt="MoveActive" /> : <span className="ma-wordmark"><b>Move</b>Active</span>}
        </button>
        <div className="ma-workspace-row">
          <div className="ma-workspace-badge" aria-hidden="true">{admin ? <ShieldCheck size={20} /> : <Store size={20} />}</div>
          <div><div className="ma-workspace-name">{admin ? 'Partner workspace' : 'Core Collective'}</div><div className="ma-workspace-sub">{admin ? 'Administration · Demo' : 'Studio workspace · Demo'}</div></div>
        </div>
        <nav className="ma-subnav-wrap" aria-label={admin ? 'Admin workspace navigation' : 'Studio workspace navigation'}>
          {tabs.map(({ id, label, Icon, select }) => (
            <button key={id} type="button" aria-current={props.activeTab === id ? 'page' : undefined} className={'ma-subnav-tab' + (props.activeTab === id ? ' active' : '')} onClick={select}>
              <Icon size={16} strokeWidth={1.8} /><span>{label}</span>
              {id === 'partners' && props.pendingReviewCount > 0 && <span className="ma-tab-badge" aria-label={props.pendingReviewCount + ' awaiting review'}>{props.pendingReviewCount}</span>}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
