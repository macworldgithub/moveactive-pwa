import { useEffect, useState } from 'react';
import type { AdminTab, Perspective, StudioTab, UserTab } from '../types/demo';
export type Route = { role: 'admin'; tab: AdminTab } | { role: 'studio'; tab: StudioTab } | { role: 'user'; tab: UserTab };
const sections = { admin: ['overview', 'partners', 'content', 'orders', 'attribution', 'settings'], studio: ['overview', 'profile', 'instructors', 'content', 'referrals', 'reports'], user: ['discover', 'move', 'studios', 'shop', 'you'] };
function readRoute(): Route {
  const params = new URLSearchParams(location.search);
  const role = params.get('role') === 'admin' ? 'admin' : params.get('role') === 'studio' ? 'studio' : 'user';
  const tab = params.get('tab') || params.get('section') || sections[role][0];
  return { role, tab: sections[role].includes(tab) ? tab : sections[role][0] } as Route;
}
export function useExperienceRoute() {
  const [route, setRoute] = useState<Route>(readRoute);
  useEffect(() => {
    const onPop = () => { setRoute(readRoute()); window.scrollTo({ top: 0, behavior: 'instant' }); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const navigate = (next: Route) => {
    if (next.role === route.role && next.tab === route.tab) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const url = new URL(location.href);
    url.searchParams.set('role', next.role); url.searchParams.set('tab', next.tab); url.searchParams.delete('section');
    history.pushState(null, '', url);
    setRoute(next); window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const switchRole = (role: Perspective) => navigate({ role, tab: sections[role][0] } as Route);
  return { route, navigate, switchRole };
}
