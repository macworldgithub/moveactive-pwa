import { useLayoutEffect, useState } from 'react';
import { AdminWorkspacePage } from './components/AdminWorkspacePage';
import { AdminContent } from './components/AdminContent';
import { AdminOverview } from './components/AdminOverview';
import { AdminPartners } from './components/AdminPartners';
import { DemoInfoModal } from './components/DemoInfoModal';
import { ExperienceBar } from './components/ExperienceBar';
import { StudioView } from './components/StudioView';
import { UserView, type BagItem } from './components/UserView';
import { WorkspaceHeader } from './components/WorkspaceHeader';
import { InstallBanner } from './components/InstallBanner';
import { usePwaInstall } from './hooks/usePwaInstall';
import { Sparkles } from 'lucide-react';
import { createInitialDemoState } from './data/demoData';
import type {
  ActivityEntry,
  AdminTab,
  Perspective,
  SharedDemoState,
  StudioTab,
  UserTab,
} from './types/demo';

function formatNowTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function App() {
  const [perspective, setPerspective] = useState<Perspective>('user');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');
  const [studioTab, setStudioTab] = useState<StudioTab>('overview');
  const [userTab, setUserTab] = useState<UserTab>('explore');
  const [saved, setSaved] = useState<string[]>([]);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [location, setLocation] = useState('Prahran');
  const [infoOpen, setInfoOpen] = useState(false);

  const [demoState, setDemoState] = useState<SharedDemoState>(createInitialDemoState);
  const [installBannerDismissed, setInstallBannerDismissed] = useState(() =>
    window.localStorage.getItem('moveactive-install-dismissed') === 'true'
  );
  const pwa = usePwaInstall();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [perspective, userTab, studioTab, adminTab]);

  const pushActivity = (
    title: string,
    detail: string,
    sourcePerspective: Perspective
  ): ActivityEntry => ({
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    detail,
    perspective: sourcePerspective,
    timestampLabel: formatNowTime(),
  });

  const handleResetDemo = () => {
    setDemoState(createInitialDemoState());
    setSaved([]);
    setBag([]);
    setLocation('Prahran');
  };

  const dismissInstallBanner = () => {
    window.localStorage.setItem('moveactive-install-dismissed', 'true');
    setInstallBannerDismissed(true);
  };

  const selectUserTab = (tab: UserTab) => {
    setUserTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openShop = () => {
    setPerspective('user');
    selectUserTab('orders');
  };

  const handleApprovePartner = (partnerId: string) => {
    setDemoState((prev) => {
      const target = prev.partners.find((p) => p.id === partnerId);
      if (!target || target.status === 'approved') return prev;

      return {
        ...prev,
        partners: prev.partners.map((p) =>
          p.id === partnerId ? { ...p, status: 'approved' } : p
        ),
        activities: [
          pushActivity(`Approved partner · ${target.name}`, target.location, 'admin'),
          ...prev.activities,
        ],
      };
    });
  };

  const handleToggleFeaturePartner = (partnerId: string) => {
    setDemoState((prev) => {
      const target = prev.partners.find((p) => p.id === partnerId);
      if (!target) return prev;
      const nextFeatured = !target.featured;

      return {
        ...prev,
        partners: prev.partners.map((p) =>
          p.id === partnerId ? { ...p, featured: nextFeatured } : p
        ),
        activities: [
          pushActivity(
            `${nextFeatured ? 'Featured' : 'Unfeatured'} partner · ${target.name}`,
            target.location,
            'admin'
          ),
          ...prev.activities,
        ],
      };
    });
  };

  const handleTogglePublishedClass = (classId: string, source: Perspective = 'admin') => {
    setDemoState((prev) => {
      const target = prev.classes.find((c) => c.id === classId);
      if (!target) return prev;
      const nextPublished = !target.published;

      return {
        ...prev,
        classes: prev.classes.map((c) =>
          c.id === classId ? { ...c, published: nextPublished } : c
        ),
        activities: [
          pushActivity(
            `${nextPublished ? 'Published' : 'Unpublished'} class · ${target.title}`,
            target.studioName,
            source
          ),
          ...prev.activities,
        ],
      };
    });
  };

  const handleCompleteSession = (classTitle: string, source: Perspective) => {
    setDemoState((prev) => prev.activities.some((entry) => entry.title === 'Completed demo session' && entry.detail === classTitle) ? prev : ({
      ...prev,
      demoSessionsCompleted: prev.demoSessionsCompleted + 1,
      activities: [
        pushActivity('Completed demo session', classTitle, source),
        ...prev.activities,
      ],
    }));
  };

  const handlePlaceDemoOrder = (productName: string, source: Perspective) => {
    setDemoState((prev) => ({
      ...prev,
      demoOrders: prev.demoOrders + 1,
      activities: [
        pushActivity('Placed demo order', productName, source),
        ...prev.activities,
      ],
    }));
  };

  const handleUpdatePartnerProfile = () => {
    setDemoState((prev) => ({
      ...prev,
      activities: [
        pushActivity('Updated studio details', 'Core Collective · Prahran', 'studio'),
        ...prev.activities,
      ],
    }));
  };

  const pendingReviewCount = demoState.partners.filter(
    (p) => p.status === 'awaiting_review'
  ).length;

  return (
    <div className="ma-shell">
      <ExperienceBar
        perspective={perspective}
        onChangePerspective={(next) => { setPerspective(next); window.scrollTo({ top: 0, behavior: 'instant' }); }}
        onOpenInfo={() => setInfoOpen(true)}
        onResetDemo={handleResetDemo}
      />

      {perspective === 'studio' && (
        <div className="studio-notice">
          <Sparkles size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>Exploratory studio portal: Beyond original lean MVP</span>
        </div>
      )}

      {perspective !== 'user' && <div className="ma-workspace">
        {perspective === 'admin'
          ? <WorkspaceHeader perspective="admin" activeTab={adminTab} pendingReviewCount={pendingReviewCount} onSelectTab={(tab) => { setAdminTab(tab); window.scrollTo({ top: 0, behavior: 'instant' }); }} />
          : <WorkspaceHeader perspective="studio" activeTab={studioTab} pendingReviewCount={pendingReviewCount} onSelectTab={(tab) => { setStudioTab(tab); window.scrollTo({ top: 0, behavior: 'instant' }); }} />}
        <main className="ma-main">
        {perspective === 'admin' && adminTab === 'overview' && (
          <AdminOverview
            demoOrders={demoState.demoOrders}
            demoSessionsCompleted={demoState.demoSessionsCompleted}
            partners={demoState.partners}
            activities={demoState.activities}
            onApprovePartner={handleApprovePartner}
            onExplorePartners={() => setAdminTab('partners')}
          />
        )}

        {perspective === 'admin' && adminTab === 'partners' && (
          <AdminPartners
            partners={demoState.partners}
            onApprovePartner={handleApprovePartner}
            onToggleFeature={handleToggleFeaturePartner}
          />
        )}

        {perspective === 'admin' && adminTab === 'content' && (
          <AdminContent
            classes={demoState.classes}
            onTogglePublished={handleTogglePublishedClass}
          />
        )}

        {perspective === 'admin' && (adminTab === 'orders' || adminTab === 'attribution' || adminTab === 'settings') && (
          <AdminWorkspacePage tab={adminTab} activities={demoState.activities} onShop={openShop} />
        )}

        {perspective === 'studio' && (
          <StudioView
            activeTab={studioTab}
            classes={demoState.classes}
            activities={demoState.activities}
            demoOrders={demoState.demoOrders}
            demoSessionsCompleted={demoState.demoSessionsCompleted}
            onSelectTab={setStudioTab}
            onUpdatePartnerProfile={handleUpdatePartnerProfile}
            onPlaceDemoOrder={(name) => handlePlaceDemoOrder(name, 'studio')}
            onCompleteSession={(title) => handleCompleteSession(title, 'studio')}
            onTogglePublished={(id) => handleTogglePublishedClass(id, 'studio')}
          />
        )}

        </main>
      </div>}
      {perspective === 'user' && (
          <UserView
            activeTab={userTab}
            onSelectTab={selectUserTab}
            orderNames={demoState.activities.filter((entry) => entry.title === 'Placed demo order' && entry.perspective === 'user').map((entry) => entry.detail)}
            saved={saved}
            onToggleSaved={(id) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])}
            bag={bag}
            onChangeBag={setBag}
            location={location}
            onChangeLocation={setLocation}
            partners={demoState.partners}
            classes={demoState.classes}
            demoSessionsCompleted={demoState.demoSessionsCompleted}
            onCompleteSession={(title) => handleCompleteSession(title, 'user')}
            onPlaceDemoOrder={(name) => handlePlaceDemoOrder(name, 'user')}
          />
        )}

      <InstallBanner
        canPromptInstall={pwa.canPromptInstall}
        isInstalled={pwa.isInstalled}
        isIosSafari={pwa.isIosSafari}
        offlineReady={pwa.offlineReady}
        needRefresh={pwa.needRefresh}
        bannerDismissed={installBannerDismissed}
        onInstall={() => void pwa.promptInstall()}
        onDismissBanner={dismissInstallBanner}
        onUpdateApp={() => void pwa.updateServiceWorker(true)}
        onDismissUpdate={pwa.dismissUpdate}
        onDismissOfflineReady={pwa.dismissOfflineReady}
      />

      {perspective !== 'user' && <footer className="ma-footer">
        <div className="ma-footer-line">Move well. Feel good. Stay connected.</div>
      </footer>}

      <DemoInfoModal
        isOpen={infoOpen}
        onClose={() => setInfoOpen(false)}
        onReset={handleResetDemo}
      />
    </div>
  );
}

export default App;
