import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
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
import { useExperienceRoute } from './hooks/useExperienceRoute';
import { createInitialDemoState, DEMO_PRODUCTS } from './data/demoData';
import type { ActivityEntry, AdminTab, DemoOrder, OrderStatus, Perspective, SharedDemoState, StudioTab, UserTab } from './types/demo';
const STATE_KEY = 'moveactive.experience.v5';
const LEGACY_SAMPLE_ACTIVITY_IDS = new Set(['seed-act-1', 'seed-act-2', 'seed-act-3']);

function initialState(): SharedDemoState {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as SharedDemoState;
      if (Array.isArray(saved.partners) && Array.isArray(saved.classes) && Array.isArray(saved.orders) && Array.isArray(saved.cart) && Array.isArray(saved.savedIds) && Array.isArray(saved.completedSessionIds) && saved.member && typeof saved.member.name === 'string') {
        const seed = createInitialDemoState();
        const savedActivities = Array.isArray(saved.activities) ? saved.activities : [];
        const hasLegacySamples = savedActivities.some((entry) => LEGACY_SAMPLE_ACTIVITY_IDS.has(entry.id));
        const activities = savedActivities.filter((entry) => !LEGACY_SAMPLE_ACTIVITY_IDS.has(entry.id));
        const partners = seed.partners.map((partner) => {
          const stored = saved.partners.find((entry) => entry.id === partner.id);
          if (!stored) return partner;

          // The old samples started with Form & Feeling already marked approved.
          const restorePending = hasLegacySamples && partner.status === 'awaiting_review'
            && !activities.some((entry) => entry.perspective === 'admin' && entry.title === `Approved partner · ${stored.name}`);
          return { ...partner, ...stored, status: restorePending ? partner.status : stored.status, image: partner.image };
        });
        return {
          ...seed,
          ...saved,
          activities,
          partners,
          classes: seed.classes.map((item) => ({ ...item, published: saved.classes.find((entry) => entry.id === item.id)?.published ?? item.published })),
        };
      }
    }
  } catch { /* Private browsing and old data must not prevent opening the app. */ }
  return createInitialDemoState();
}
function activity(title: string, detail: string, perspective: Perspective): ActivityEntry {
  const now = new Date();
  const datePart = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const timePart = now
    .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })
    .toLowerCase();
  return {
    id: crypto.randomUUID(),
    title,
    detail,
    perspective,
    timestampLabel: `${datePart}, ${timePart}`,
  };
}
export function App() {
  const { route, navigate, switchRole } = useExperienceRoute();
  const [state, setState] = useState<SharedDemoState>(initialState);
  const [infoOpen, setInfoOpen] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const [toast, setToast] = useState('');
  const [installDismissed, setInstallDismissed] = useState(() => { try { return localStorage.getItem('moveactive-install-dismissed') === 'true'; } catch { return false; } });
  const pwa = usePwaInstall();
  useEffect(() => { try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch { /* Storage optional. */ } }, [state]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(''), 3500); return () => clearTimeout(timer); }, [toast]);
  const reset = () => { setState(createInitialDemoState()); setResetVersion(v => v + 1); setToast('Demo reset. A fresh start.'); };
  const approve = (id: string) => {
    setState(prev => { const p = prev.partners.find(p => p.id === id); return !p || p.status === 'approved' ? prev : { ...prev, partners: prev.partners.map(p => p.id === id ? { ...p, status: 'approved' } : p), activities: [activity(`Approved partner · ${p.name}`, p.location, 'admin'), ...prev.activities] }; });
    setToast('Partner approved in the shared demo');
  };
  const feature = (id: string) => {
    setState(prev => { const p = prev.partners.find(p => p.id === id); return !p ? prev : { ...prev, partners: prev.partners.map(p => p.id === id ? { ...p, featured: !p.featured } : p), activities: [activity(`${p.featured ? 'Unfeatured' : 'Featured'} partner · ${p.name}`, p.location, 'admin'), ...prev.activities] }; });
    setToast('Shared studio directory updated');
  };
  const publish = (id: string) => {
    setState(prev => { const item = prev.classes.find(c => c.id === id); return !item ? prev : { ...prev, classes: prev.classes.map(c => c.id === id ? { ...c, published: !c.published } : c), activities: [activity(`${item.published ? 'Unpublished' : 'Published'} session`, item.title, route.role), ...prev.activities] }; });
    setToast('Shared content library updated');
  };
  const complete = (id: string) => {
    setState(prev => { const item = prev.classes.find(c => c.id === id); return !item || prev.completedSessionIds.includes(id) ? prev : { ...prev, completedSessionIds: [...prev.completedSessionIds, id], demoSessionsCompleted: prev.completedSessionIds.length + 1, activities: [{ ...activity('Completed demo session', item.title, 'user'), source: item.studioName }, ...prev.activities] }; });
    setToast('A little win. Demo session completed.');
  };
  const checkout = (referral: string): DemoOrder => {
    const order: DemoOrder = { id: `MA-DEMO-${1043 + state.orders.length}`, createdAt: new Date().toISOString(), items: state.cart.map(i => ({ ...i })), total: Math.round(state.cart.reduce((sum, i) => sum + (DEMO_PRODUCTS.find(p => p.id === i.productId)?.price ?? 0) * i.quantity, 0) * 100) / 100, source: referral === 'CORE10' ? 'CORE10 · Core Collective' : referral === 'MIA10' ? 'MIA10 · Mia Chen' : state.cart[0]?.source || 'Direct', status: 'Confirmed' };
    setState(prev => ({ ...prev, cart: [], orders: [order, ...prev.orders], demoOrders: prev.orders.length + 1, activities: [{ ...activity(`${order.id} · ${order.total.toLocaleString('en-AU', { style: 'currency', currency: 'AUD' })}`, order.source, 'user'), source: order.source, orderId: order.id }, ...prev.activities] }));
    return order;
  };
  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setState(prev => ({ ...prev, orders: prev.orders.map(o => o.id === id ? { ...o, status } : o), activities: [activity('Updated demo order', `${id} · ${status}`, route.role), ...prev.activities] }));
    setToast(`Demo order marked ${status.toLowerCase()}`);
  };
  const updateProfile = (profile: { name: string; suburb: string; about: string }) => {
    setState(prev => ({ ...prev, partners: prev.partners.map(p => p.id === 'partner-stillness' ? { ...p, name: profile.name, location: profile.suburb, description: profile.about } : p), activities: [activity(`Updated ${profile.name}`, 'Partner workspace', 'studio'), ...prev.activities] }));
    setToast('Your shared demo profile has been saved');
  };
  const studio = state.partners.find(p => p.id === 'partner-stillness')!;
  const isAdminOverview = route.role === 'admin' && route.tab === 'overview';
  return <div className={'ma-shell perspective-' + route.role + (isAdminOverview ? ' showing-admin-overview' : '')}>
    <a href={route.role === 'user' ? '#consumer-main' : '#workspace-main'} className="skip-link">Skip to content</a>
    <ExperienceBar perspective={route.role} onChangePerspective={switchRole} onOpenInfo={() => setInfoOpen(true)} onResetDemo={reset} />
    {route.role === 'studio' && <div className="studio-notice"><Sparkles size={17} /><span>Exploratory studio portal · Beyond original lean MVP</span></div>}
    {route.role === 'user' ? <UserView key={resetVersion} activeTab={route.tab} onSelectTab={(tab: UserTab) => navigate({ role: 'user', tab })} state={state} onChange={setState} onCompleteSession={complete} onCheckout={checkout} notify={setToast} /> : <div className="workspace-layout">
      <WorkspaceHeader perspective={route.role} adminTab={route.role === 'admin' ? route.tab : 'overview'} studioTab={route.role === 'studio' ? route.tab : 'overview'} pendingReviewCount={state.partners.filter(p => p.status === 'awaiting_review').length} onSelectAdminTab={(tab: AdminTab) => navigate({ role: 'admin', tab })} onSelectStudioTab={(tab: StudioTab) => navigate({ role: 'studio', tab })} studioName={studio.name} />
      <main className="ma-main" id="workspace-main">
        {isAdminOverview && <AdminOverview demoOrders={state.demoOrders} demoSessionsCompleted={state.demoSessionsCompleted} partners={state.partners} activities={state.activities} onApprovePartner={approve} onExplorePartners={() => navigate({ role: 'admin', tab: 'partners' })} onViewActivity={() => navigate({ role: 'admin', tab: 'attribution' })} />}
        {route.role === 'admin' && route.tab === 'partners' && <AdminPartners partners={state.partners} onApprovePartner={approve} onToggleFeature={feature} />}
        {route.role === 'admin' && route.tab === 'content' && <AdminContent classes={state.classes} onTogglePublished={publish} />}
        {route.role === 'admin' && route.tab === 'orders' && <AdminOrders orders={state.orders} onStatusChange={updateOrderStatus} />}
        {route.role === 'admin' && route.tab === 'attribution' && <AdminAttribution orders={state.orders} activities={state.activities} />}
        {route.role === 'admin' && route.tab === 'settings' && <AdminSettings />}
        {route.role === 'studio' && <StudioView key={resetVersion} activeTab={route.tab} classes={state.classes} activities={state.activities} demoOrders={state.demoOrders} demoSessionsCompleted={state.demoSessionsCompleted} onSelectTab={(tab: StudioTab) => navigate({ role: 'studio', tab })} onUpdatePartnerProfile={updateProfile} onTogglePublished={publish} partner={studio} orders={state.orders} onStatusChange={updateOrderStatus} />}
      </main>
      <footer className="ma-footer"><div className="ma-footer-line"><span>Move well. Feel good. Stay connected.</span><small>Illustrative data + shared demo actions</small></div></footer>
    </div>}
    <InstallBanner canPromptInstall={pwa.canPromptInstall} isInstalled={pwa.isInstalled} isIosSafari={pwa.isIosSafari} offlineReady={pwa.offlineReady} needRefresh={pwa.needRefresh} bannerDismissed={installDismissed} onInstall={() => void pwa.promptInstall()} onDismissBanner={() => { try { localStorage.setItem('moveactive-install-dismissed', 'true'); } catch { /* Storage optional. */ } setInstallDismissed(true); }} onUpdateApp={() => void pwa.updateServiceWorker(true)} onDismissUpdate={pwa.dismissUpdate} onDismissOfflineReady={pwa.dismissOfflineReady} />
    {toast && <div className="experience-toast" role="status">{toast}</div>}
    <DemoInfoModal isOpen={infoOpen} onClose={() => setInfoOpen(false)} onReset={reset} />
  </div>;
}
export default App;
