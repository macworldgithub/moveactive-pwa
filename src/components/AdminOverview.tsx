import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Play,
  ShoppingBag,
  Store,
  Users,
} from 'lucide-react';
import { ASSETS } from '../assets/images';
import { SEEDED_METRICS, WEEKLY_BAR_SERIES } from '../data/demoData';
import type { ActivityEntry, PartnerStudio } from '../types/demo';

interface AdminOverviewProps {
  demoOrders: number;
  demoSessionsCompleted: number;
  partners: PartnerStudio[];
  activities: ActivityEntry[];
  onApprovePartner: (partnerId: string) => void;
  onExplorePartners: () => void;
  onViewActivity: () => void;
}

function renderActivityIcon(item: ActivityEntry) {
  if (item.orderId || item.title.toLowerCase().includes('order')) {
    return <ShoppingBag size={17} strokeWidth={1.75} />;
  }
  if (item.title.toLowerCase().includes('session')) {
    return <CheckCircle2 size={17} strokeWidth={1.75} />;
  }
  if (item.title.toLowerCase().includes('publish')) {
    return <Play size={17} strokeWidth={1.75} />;
  }
  return <Store size={17} strokeWidth={1.75} />;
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
  const pendingPartners = partners.filter((p) => p.status === 'awaiting_review');
  const visibleActivities = activities.slice(0, 4);

  return (
    <div className="ma-stack ma-admin-overview">
      {/* Section Header */}
      <section className="ma-page-header" aria-label="The partner perspective">
        <div className="ma-eyebrow">THE PARTNER PERSPECTIVE</div>
        <div className="ma-title-row">
          <h1 className="ma-display-title">
            A little
            <br />
            perspective.
          </h1>
          <span className="ma-status-pill">
            <span className="ma-dot-sage" aria-hidden="true" />
            Admin demo
          </span>
        </div>
        <p className="ma-page-subtitle">A considered view of your movement community.</p>
      </section>

      {/* 2x2 KPI Stat Cards */}
      <section className="ma-kpi-grid" aria-label="Community metrics">
        <article className="ma-kpi-card">
          <div className="ma-kpi-top">
            <span className="ma-kpi-label">
              Community
              <br />
              members
            </span>
            <Users className="ma-kpi-icon" size={18} strokeWidth={1.7} aria-hidden="true" />
          </div>
          <div className="ma-kpi-value">{SEEDED_METRICS.communityMembers.toLocaleString()}</div>
          <div className="ma-kpi-caption">Seeded illustration · not live analytics</div>
        </article>

        <article className="ma-kpi-card">
          <div className="ma-kpi-top">
            <span className="ma-kpi-label">
              Minutes of
              <br />
              movement
            </span>
            <Play className="ma-kpi-icon" size={18} strokeWidth={1.7} aria-hidden="true" />
          </div>
          <div className="ma-kpi-value">{SEEDED_METRICS.movementMinutes.toLocaleString()}</div>
          <div className="ma-kpi-caption">Seeded illustration · not live analytics</div>
        </article>

        <article className="ma-kpi-card">
          <div className="ma-kpi-top">
            <span className="ma-kpi-label">Demo orders</span>
            <ShoppingBag className="ma-kpi-icon" size={18} strokeWidth={1.7} aria-hidden="true" />
          </div>
          <div className="ma-kpi-value">{demoOrders}</div>
          <div className="ma-kpi-caption">Shared demo state · all sources</div>
        </article>

        <article className="ma-kpi-card">
          <div className="ma-kpi-top">
            <span className="ma-kpi-label">
              Demo sessions
              <br />
              completed
            </span>
            <CheckCircle2 className="ma-kpi-icon" size={18} strokeWidth={1.7} aria-hidden="true" />
          </div>
          <div className="ma-kpi-value">{demoSessionsCompleted}</div>
          <div className="ma-kpi-caption">Shared demo state · all sources</div>
        </article>
      </section>

      {/* Room to grow Chart Card */}
      <section className="ma-card" aria-label="Weekly session starts chart">
        <h3 className="ma-card-title">Room to grow.</h3>
        <p className="ma-card-subtitle">An illustrative week of session starts</p>
        <span className="ma-tag-pill">Seeded example</span>

        <div className="ma-chart-stat-row">
          <span className="ma-chart-big-num">{SEEDED_METRICS.weeklyStartsTotal}</span>
          <div className="ma-chart-stat-desc">
            illustrative session starts
            <br />
            not connected to demo activity
          </div>
        </div>

        <div
          className="ma-chart-area"
          role="img"
          aria-label="Bar chart showing Mon through Sun illustrative session starts with Saturday peak"
        >
          <div className="ma-chart-gridlines">
            <div className="ma-chart-line" />
            <div className="ma-chart-line" />
            <div className="ma-chart-line" />
            <div className="ma-chart-line" />
            <div className="ma-chart-line" />

            <div className="ma-chart-bars-layer">
              {WEEKLY_BAR_SERIES.map((bar) => (
                <div key={bar.day} className="ma-bar-col">
                  <div
                    className={`ma-bar ${bar.isPeak ? 'peak' : ''}`}
                    style={{ height: `${bar.heightPct}%` }}
                    title={`${bar.day}: illustrative activity`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="ma-chart-days" aria-hidden="true">
            {WEEKLY_BAR_SERIES.map((bar) => (
              <span key={bar.day} className="ma-chart-day">
                {bar.day}
              </span>
            ))}
          </div>
        </div>

        <div className="ma-chart-footer">
          <span className="ma-chart-legend">
            <span className="ma-dot-sage-soft" aria-hidden="true" />
            Seeded movement trend
          </span>
          <span>Illustrative only</span>
        </div>
      </section>

      {/* Curated Connections Editorial Split Card */}
      <section className="ma-curated-card" aria-label="Curated connections">
        <div className="ma-curated-body">
          <div>
            <div className="ma-curated-eyebrow">
              CURATED
              <br />
              CONNECTIONS
            </div>
            <h3 className="ma-curated-heading">
              The right
              <br />
              spaces.
              <br />
              The right
              <br />
              feeling.
            </h3>
            <p className="ma-curated-copy">
              Thoughtful partners are at the heart of the experience. Review their spaces and help the
              community find its next favourite.
            </p>
          </div>

          <button type="button" className="ma-white-cta" onClick={onExplorePartners}>
            <span>Explore partners</span>
            <ArrowRight size={15} strokeWidth={1.8} />
          </button>
        </div>

        <div className="ma-curated-media">
          <img
            src={ASSETS.lifestyle}
            alt="Movement member holding a rolled studio mat"
          />
        </div>
      </section>

      {/* A Little Activity Card */}
      <section className="ma-card" aria-label="A little activity">
        <h3 className="ma-card-title">A little activity</h3>
        <p className="ma-card-subtitle">Actions recorded in the shared demo</p>
        <button
          type="button"
          className="ma-text-link"
          onClick={onViewActivity}
        >
          <span>View all</span>
          <ArrowUpRight size={15} strokeWidth={1.8} />
        </button>
              
        {activities.length === 0 ? (
          <div className="ma-empty-state">
            <div className="ma-empty-icon-box" aria-hidden="true">
              <ArrowDownLeft size={20} strokeWidth={1.75} />
            </div>
            <h4 className="ma-empty-title">A fresh start</h4>
            <p className="ma-empty-copy">
              Complete a session, update a partner or place a demo order. Your shared activity will
              appear here.
            </p>
          </div>
        ) : (
          <div className="ma-activity-list">
            {visibleActivities.map((item) => (
              <div key={item.id} className="ma-activity-item">
                <div className="ma-activity-left">
                  <div className="ma-activity-icon-box" aria-hidden="true">
                    {renderActivityIcon(item)}
                  </div>
                  <div className="ma-activity-main">
                    <span className="ma-activity-title">{item.title}</span>
                    <span className="ma-activity-meta">
                      {item.detail} · {item.timestampLabel}
                    </span>
                  </div>
                </div>
                <span className="ma-role-chip">
                  {item.perspective.charAt(0).toUpperCase() + item.perspective.slice(1)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* The Review Queue Card */}
      <section className="ma-card" aria-label="The review queue">
        <h3 className="ma-card-title">The review queue</h3>
        <p className="ma-card-subtitle">Seeded partner applications</p>

        {pendingPartners.length > 0 ? (
          <div className="ma-queue-list">
            {pendingPartners.map((partner) => (
              <div key={partner.id} className="ma-queue-item">
                <div className="ma-queue-left">
                  <div className="ma-queue-thumb">
                    <img src={partner.image} alt={partner.name} />
                  </div>
                  <div className="ma-queue-info">
                    <h4 className="ma-queue-name">{partner.name}</h4>
                    <p className="ma-queue-meta">{partner.location} · Awaiting review</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="ma-btn-plum"
                  onClick={() => onApprovePartner(partner.id)}
                >
                  <span>Approve</span>
                  <Check size={15} strokeWidth={2} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="ma-empty-state" style={{ paddingTop: 34, paddingBottom: 16 }}>
            <div className="ma-empty-icon-box" aria-hidden="true">
              <CheckCircle2 size={20} strokeWidth={1.75} />
            </div>
            <h4 className="ma-empty-title">All caught up</h4>
            <p className="ma-empty-copy">
              Every seeded studio has been approved in this demo.
            </p>

          </div>
        )}
      </section>
    </div>
  );
}
