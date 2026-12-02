import { useState } from 'react';
import { AdminAttribution, AdminContent, AdminOrders, AdminSettings } from './components/AdminContent';
import { AdminOverview } from './components/AdminOverview';
import { AdminPartners } from './components/AdminPartners';
import { DemoInfoModal } from './components/DemoInfoModal';
import { ExperienceBar } from './components/ExperienceBar';
import { StudioView } from './components/StudioView';
import { UserView } from './components/UserView';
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
  const [perspective, setPerspective] = useState<Perspective>('admin');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');
  const [studioTab, setStudioTab] = useState<StudioTab>('overview');
  const [userTab, setUserTab] = useState<UserTab>('explore');
  const [infoOpen, setInfoOpen] = useState(false);

  const [demoState, setDemoState] = useState<SharedDemoState>(createInitialDemoState);
  const [installBannerDismissed, setInstallBannerDismissed] = useState(() =>
    window.localStorage.getItem('moveactive-install-dismissed') === 'true'
  );
  const pwa = usePwaInstall();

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
  };

  const dismissInstallBanner = () => {
    window.localStorage.setItem('moveactive-install-dismissed', 'true');
    setInstallBannerDismissed(true);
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
    setDemoState((prev) => ({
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
        onChangePerspective={setPerspective}
        onOpenInfo={() => setInfoOpen(true)}
        onResetDemo={handleResetDemo}
      />

      {perspective === 'studio' && (
        <div className="studio-notice">
          <Sparkles size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>Exploratory studio portal: Beyond original lean MVP</span>
        </div>
      )}

      <WorkspaceHeader
        perspective={perspective}
        adminTab={adminTab}
        studioTab={studioTab}
        userTab={userTab}
        pendingReviewCount={pendingReviewCount}
        demoOrdersCount={demoState.demoOrders}
        onSelectAdminTab={setAdminTab}
        onSelectStudioTab={setStudioTab}
        onSelectUserTab={setUserTab}
      />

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

        {perspective === 'admin' && adminTab === 'orders' && <AdminOrders demoOrders={demoState.demoOrders} activities={demoState.activities} />}
        {perspective === 'admin' && adminTab === 'attribution' && <AdminAttribution activities={demoState.activities} />}
        {perspective === 'admin' && adminTab === 'settings' && <AdminSettings onReset={handleResetDemo} />}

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

        {perspective === 'user' && (
          <UserView
            activeTab={userTab}
            partners={demoState.partners}
            classes={demoState.classes}
            demoOrders={demoState.demoOrders}
            demoSessionsCompleted={demoState.demoSessionsCompleted}
            onCompleteSession={(title) => handleCompleteSession(title, 'user')}
            onPlaceDemoOrder={(name) => handlePlaceDemoOrder(name, 'user')}
          />
        )}
      </main>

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

      <footer className="ma-footer">
        <div className="ma-footer-line">Move well. Feel good. Stay connected.</div>
      </footer>

      <DemoInfoModal
        isOpen={infoOpen}
        onClose={() => setInfoOpen(false)}
        onReset={handleResetDemo}
      />
    </div>
  );
}

export default App;

