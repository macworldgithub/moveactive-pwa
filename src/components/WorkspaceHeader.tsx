import {
  Calendar,
  Activity,
  Settings,
  BarChart3,
  Compass,
  FileText,
  LayoutGrid,
  Link2,
  Play,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  UsersRound,
  UserRound,
} from 'lucide-react';
import type { AdminTab, Perspective, StudioTab, UserTab } from '../types/demo';

interface WorkspaceHeaderProps {
  perspective: Perspective;
  adminTab: AdminTab;
  studioTab: StudioTab;
  userTab: UserTab;
  pendingReviewCount: number;
  demoOrdersCount: number;
  onSelectAdminTab: (tab: AdminTab) => void;
  onSelectStudioTab: (tab: StudioTab) => void;
  onSelectUserTab: (tab: UserTab) => void;
}

export function WorkspaceHeader({
  perspective,
  adminTab,
  studioTab,
  userTab,
  pendingReviewCount,
  demoOrdersCount,
  onSelectAdminTab,
  onSelectStudioTab,
  onSelectUserTab,
}: WorkspaceHeaderProps) {
  const workspaceMeta =
    perspective === 'admin'
      ? {
          title: 'Partner workspace',
          subtitle: 'Administration · Demo',
          icon: <ShieldCheck size={20} strokeWidth={1.75} />,
        }
      : perspective === 'studio'
        ? {
          title: 'Core Collective',
          subtitle: 'Studio workspace · Demo',
            icon: <Store size={20} strokeWidth={1.75} />,
          }
        : {
            title: 'Member space',
            subtitle: 'Community · Demo',
            icon: <Sparkles size={20} strokeWidth={1.75} />,
          };

  return (
    <section className="ma-workspace-header" aria-label="Workspace navigation">
      <div className="ma-workspace-inner">
        <h1 className="ma-wordmark">
          <span className="ma-wordmark-strong">Move</span>
          <span className="ma-wordmark-light">Active</span>
        </h1>

        <div className="ma-workspace-row">
          <div className="ma-workspace-badge" aria-hidden="true">
            {workspaceMeta.icon}
          </div>
          <div>
            <div className="ma-workspace-name">{workspaceMeta.title}</div>
            <div className="ma-workspace-sub">{workspaceMeta.subtitle}</div>
          </div>
        </div>

        {perspective === 'admin' && (
          <nav className="ma-subnav-wrap" aria-label="Admin sections">
            <button
              type="button"
              className={`ma-subnav-tab ${adminTab === 'overview' ? 'active' : ''}`}
              onClick={() => onSelectAdminTab('overview')}
            >
              <LayoutGrid size={16} strokeWidth={1.8} />
              <span>Overview</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${adminTab === 'partners' ? 'active' : ''}`}
              onClick={() => onSelectAdminTab('partners')}
            >
              <Store size={16} strokeWidth={1.8} />
              <span>Partners</span>
              {pendingReviewCount > 0 && (
                <span className="ma-tab-badge" aria-label={`${pendingReviewCount} awaiting review`}>
                  {pendingReviewCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${adminTab === 'content' ? 'active' : ''}`}
              onClick={() => onSelectAdminTab('content')}
            >
              <Play size={16} strokeWidth={1.8} />
              <span>Content</span>
            </button>
            <button type="button" className={`ma-subnav-tab ${adminTab === 'orders' ? 'active' : ''}`} onClick={() => onSelectAdminTab('orders')}>
              <ShoppingBag size={16} strokeWidth={1.8} /><span>Orders</span>
              {demoOrdersCount > 0 && <span className="ma-tab-badge">{demoOrdersCount}</span>}
            </button>
            <button type="button" className={`ma-subnav-tab ${adminTab === 'attribution' ? 'active' : ''}`} onClick={() => onSelectAdminTab('attribution')}>
              <Activity size={16} strokeWidth={1.8} /><span>Attribution</span>
            </button>
            <button type="button" className={`ma-subnav-tab ${adminTab === 'settings' ? 'active' : ''}`} onClick={() => onSelectAdminTab('settings')}>
              <Settings size={16} strokeWidth={1.8} /><span>Settings</span>
            </button>
          </nav>
        )}

        {perspective === 'studio' && (
          <nav className="ma-subnav-wrap" aria-label="Studio sections">
            <button
              type="button"
              className={`ma-subnav-tab ${studioTab === 'overview' ? 'active' : ''}`}
              onClick={() => onSelectStudioTab('overview')}
            >
              <LayoutGrid size={16} strokeWidth={1.8} />
              <span>Overview</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${studioTab === 'profile' ? 'active' : ''}`}
              onClick={() => onSelectStudioTab('profile')}
            >
              <UserRound size={16} strokeWidth={1.8} />
              <span>Profile</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${studioTab === 'instructors' ? 'active' : ''}`}
              onClick={() => onSelectStudioTab('instructors')}
            >
              <UsersRound size={16} strokeWidth={1.8} />
              <span>Instructors</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${studioTab === 'content' ? 'active' : ''}`}
              onClick={() => onSelectStudioTab('content')}
            >
              <FileText size={16} strokeWidth={1.8} />
              <span>Content</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${studioTab === 'referrals' ? 'active' : ''}`}
              onClick={() => onSelectStudioTab('referrals')}
            >
              <Link2 size={16} strokeWidth={1.8} />
              <span>Referrals</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${studioTab === 'reports' ? 'active' : ''}`}
              onClick={() => onSelectStudioTab('reports')}
            >
              <BarChart3 size={16} strokeWidth={1.8} />
              <span>Reports</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${studioTab === 'schedule' ? 'active' : ''}`}
              onClick={() => onSelectStudioTab('schedule')}
            >
              <Calendar size={16} strokeWidth={1.8} />
              <span>Schedule</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${studioTab === 'orders' ? 'active' : ''}`}
              onClick={() => onSelectStudioTab('orders')}
            >
              <ShoppingBag size={16} strokeWidth={1.8} />
              <span>Orders</span>
              {demoOrdersCount > 0 && <span className="ma-tab-badge">{demoOrdersCount}</span>}
            </button>
          </nav>
        )}

        {perspective === 'user' && (
          <nav className="ma-subnav-wrap" aria-label="Member sections">
            <button
              type="button"
              className={`ma-subnav-tab ${userTab === 'explore' ? 'active' : ''}`}
              onClick={() => onSelectUserTab('explore')}
            >
              <Compass size={16} strokeWidth={1.8} />
              <span>Explore</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${userTab === 'sessions' ? 'active' : ''}`}
              onClick={() => onSelectUserTab('sessions')}
            >
              <Play size={16} strokeWidth={1.8} />
              <span>Sessions</span>
            </button>
            <button
              type="button"
              className={`ma-subnav-tab ${userTab === 'orders' ? 'active' : ''}`}
              onClick={() => onSelectUserTab('orders')}
            >
              <ShoppingBag size={16} strokeWidth={1.8} />
              <span>Orders</span>
              {demoOrdersCount > 0 && <span className="ma-tab-badge">{demoOrdersCount}</span>}
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}

