import type { ActivityEntry } from '../types/demo';

const settings = [
  ['Commerce & orders', 'Browse the studio edit, build a bag and place an illustrative order. No payments are collected.'],
  ['Content & video', 'Preview, publish and unpublish sessions. Completion records a demo session in the shared activity.'],
  ['Partners & permissions', 'Approve and feature partners to update the studio directory. The workspace roles are part of the interactive demo.'],
  ['Analytics & referrals', 'The activity feed reflects changes made in this demo. Seeded figures illustrate how reports could look.'],
];

export function AdminWorkspacePage({ tab, activities, onShop, studio }: {
  tab: 'orders' | 'attribution' | 'settings';
  activities: ActivityEntry[];
  onShop?: () => void;
  studio?: boolean;
}) {
  const orders = activities.filter((activity) => activity.title === 'Placed demo order');
  const title = studio ? 'Reports.' : { orders: 'Orders.', attribution: 'Attribution.', settings: 'Settings.' }[tab];
  return (
    <div className="ma-stack workspace-extras">
      <header className="ma-page-header"><p className="ma-eyebrow">{studio ? 'YOUR STUDIO, CONNECTED' : 'PARTNER WORKSPACE'}</p><h1 className="ma-display-title">{title}</h1></header>
      {tab === 'orders' && <section className="ma-card"><h2 className="ma-card-title">Order book</h2><p className="ma-card-subtitle">Shared demo orders</p>
        {orders.length ? <ul>{orders.map((entry) => <li key={entry.id}>{entry.detail} · {entry.timestampLabel}</li>)}</ul> :
          <div className="ma-empty-state"><h3>Your first demo order starts in the shop</h3><button type="button" className="ma-btn-soft" onClick={onShop}>Open the shop</button></div>}
      </section>}
      {tab === 'attribution' && <>
        <section className="ma-card"><h2 className="ma-card-title">Where the connection started</h2><p className="ma-card-subtitle">{orders.length} shared demo orders</p><div className="ma-empty-state"><h3>Every connection has a starting point</h3><p>Orders are grouped by the experience they came from.</p></div>
          {orders.length > 0 && <ul>{(['user', 'studio', 'admin'] as const).map((role) => <li key={role}>{role} · {orders.filter((entry) => entry.perspective === role).length}</li>)}</ul>}
        </section>
        <section className="ma-card"><h2 className="ma-card-title">Recorded activity</h2>
          {activities.length ? <ul>{activities.map((entry) => <li key={entry.id}>{entry.title} · {entry.detail}</li>)}</ul> : <div className="ma-empty-state"><h3>A fresh start</h3><p>Activity will appear here as you explore the demo.</p></div>}
        </section>
      </>}
      {studio && <section className="ma-card"><h2 className="ma-card-title">Shared demo orders</h2>
        {orders.length ? <ul>{orders.map((entry) => <li key={entry.id}>{entry.detail}</li>)}</ul> : <div className="ma-empty-state"><h3>Your first demo order starts in the shop</h3></div>}
      </section>}
      {tab === 'settings' && <section className="ma-card"><h2 className="ma-card-title">Clear by design.</h2><p className="ma-card-subtitle">How the interactive demo works.</p>
        {settings.map(([name, copy]) => <div key={name}><h3>{name}</h3><details><summary>View simulation notes</summary><p>{copy}</p></details></div>)}
      </section>}
    </div>
  );
}
