import { ArrowUpRight, Check, CheckCircle2, Play, ShoppingBag, Users } from 'lucide-react';
import { ASSETS } from '../assets/images';
import { SEEDED_METRICS, WEEKLY_BAR_SERIES } from '../data/demoData';
import type { ActivityEntry, PartnerStudio } from '../types/demo';
import { ActivityFeed } from './AdminContent';

interface AdminOverviewProps {
  demoOrders: number;
  demoSessionsCompleted: number;
  partners: PartnerStudio[];
  activities: ActivityEntry[];
  onApprovePartner: (partnerId: string) => void;
  onExplorePartners: () => void;
  onViewActivity: () => void;
}

export function AdminOverview({
  demoOrders,
  demoSessionsCompleted,
  partners,
  activities,
  onApprovePartner,
  onExplorePartners,
  onViewActivity,
}: AdminOverviewProps) {
  const pendingPartners = partners.filter((partner) => partner.status === 'awaiting_review');
  const metrics = [
    { label: 'Community members', value: SEEDED_METRICS.communityMembers.toLocaleString('en-AU'), caption: 'Seeded illustration · not live analytics', Icon: Users },
    { label: 'Minutes of movement', value: SEEDED_METRICS.movementMinutes.toLocaleString('en-AU'), caption: 'Seeded illustration · not live analytics', Icon: Play },
    { label: 'Demo orders', value: demoOrders, caption: 'Shared demo state · all sources', Icon: ShoppingBag },
    { label: 'Demo sessions completed', value: demoSessionsCompleted, caption: 'Shared demo state · unique sessions', Icon: CheckCircle2 },
  ];

  return (
    <div className="admin-overview">
      <header className="admin-overview-heading">
        <div>
          <p className="ma-eyebrow">THE PARTNER PERSPECTIVE</p>
          <h1 className="ma-display-title">A little perspective.</h1>
          <p className="ma-page-subtitle">A considered view of your movement community.</p>
        </div>
        <span className="ma-status-pill"><span className="ma-dot-sage" aria-hidden="true" />Admin demo</span>
      </header>

      <section className="ma-kpi-grid" aria-label="Community metrics">
        {metrics.map(({ label, value, caption, Icon }) => (
          <article className="ma-kpi-card" key={label}>
            <div className="ma-kpi-top">
              <span className="ma-kpi-label">{label}</span>
              <Icon className="ma-kpi-icon" size={17} strokeWidth={1.4} aria-hidden="true" />
            </div>
            <strong className="ma-kpi-value">{value}</strong>
            <span className="ma-kpi-caption">{caption}</span>
          </article>
        ))}
      </section>

      <div className="admin-overview-feature-row">
        <section className="ma-card admin-overview-chart" aria-labelledby="overview-chart-title">
          <header className="admin-overview-card-head">
            <div>
              <h2 className="ma-card-title" id="overview-chart-title">Room to grow.</h2>
              <p className="ma-card-subtitle">An illustrative week of session starts</p>
            </div>
            <span className="ma-tag-pill">Seeded example</span>
          </header>
          <div className="ma-chart-stat-row">
            <strong className="ma-chart-big-num">{SEEDED_METRICS.weeklyStartsTotal}</strong>
            <span className="ma-chart-stat-desc">illustrative session starts<br />not connected to demo activity</span>
          </div>
          <div className="admin-overview-bars" role="img" aria-label="Seeded illustrative session starts across Monday to Sunday. This chart is not live data.">
            {WEEKLY_BAR_SERIES.map(({ day, heightPct, isPeak }) => (
              <div className="ma-bar-col" key={day}>
                <span className={isPeak ? 'ma-bar peak' : 'ma-bar'} style={{ height: heightPct + '%' }} />
                <span className="ma-chart-day">{day}</span>
              </div>
            ))}
          </div>
          <div className="ma-chart-footer">
            <span className="ma-chart-legend"><span className="ma-dot-sage-soft" aria-hidden="true" />Seeded movement trend</span>
            <span>Illustrative only</span>
          </div>
        </section>

        <section className="admin-overview-editorial" aria-labelledby="overview-partners-title">
          <p className="ma-eyebrow">CURATED CONNECTIONS</p>
          <h2 id="overview-partners-title">The right spaces.<br />The right feeling.</h2>
          <p>Thoughtful partners are at the heart of the experience. Review their spaces and help the community find its next favourite.</p>
          <button type="button" className="ma-white-cta" onClick={onExplorePartners}>
            Explore partners <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <img src={ASSETS.lifestyle} alt="A considered Pilates studio environment" />
        </section>
      </div>

      <div className="admin-overview-detail-row">
        <section className="ma-card admin-overview-activity" aria-labelledby="overview-activity-title">
          <header className="admin-overview-card-head">
            <div>
              <h2 className="ma-card-title" id="overview-activity-title">A little activity</h2>
              <p className="ma-card-subtitle">Actions recorded in the shared demo</p>
            </div>
            <button type="button" className="ma-text-link" onClick={onViewActivity}>
              View all <ArrowUpRight size={13} aria-hidden="true" />
            </button>
          </header>
          <ActivityFeed activities={activities.slice(0, 4)} />
        </section>

        <section className="ma-card admin-overview-queue" aria-labelledby="overview-queue-title">
          <header className="admin-overview-card-head">
            <div>
              <h2 className="ma-card-title" id="overview-queue-title">The review queue</h2>
              <p className="ma-card-subtitle">Seeded partner applications</p>
            </div>
          </header>

          {pendingPartners.length ? (
            <ul className="ma-queue-list">
              {pendingPartners.map((partner) => (
                <li className="ma-queue-item" key={partner.id}>
                  <img className="ma-queue-thumb" src={partner.image} alt="" />
                  <div className="ma-queue-info">
                    <strong className="ma-queue-name">{partner.name}</strong>
                    <p className="ma-queue-meta">{partner.location} · Awaiting review</p>
                  </div>
                  <button type="button" className="ma-btn-plum" onClick={() => onApprovePartner(partner.id)}>
                    Approve <Check size={14} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="ma-empty-state">
              <span className="ma-empty-icon-box" aria-hidden="true"><CheckCircle2 size={22} /></span>
              <h3 className="ma-empty-title">All caught up</h3>
              <p className="ma-empty-copy">Every seeded studio has been approved in this demo.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
