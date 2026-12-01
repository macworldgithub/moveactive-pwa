import type { DaySummary } from '../utils/storage';

interface WeeklyChartProps {
  days: DaySummary[];
  targetMinutes: number;
}

export function WeeklyChart({ days, targetMinutes }: WeeklyChartProps) {
  const maxMinutes = Math.max(targetMinutes, ...days.map((d) => d.minutes), 30);

  return (
    <section className="card chart-card" aria-label="7-day activity overview">
      <div className="card-header">
        <div>
          <h2>7-Day Activity</h2>
          <p className="muted">Daily active minutes vs. {targetMinutes} min goal</p>
        </div>
        <span className="pill-badge">
          {days.reduce((acc, d) => acc + d.minutes, 0)} min total
        </span>
      </div>

      <div className="bar-chart">
        {days.map((day) => {
          const heightPct = Math.round((day.minutes / maxMinutes) * 100);
          const metGoal = day.minutes >= targetMinutes;

          return (
            <div key={day.dateISO} className="bar-col">
              <span className="bar-value">{day.minutes > 0 ? `${day.minutes}m` : ''}</span>
              <div className="bar-track">
                <div
                  className={`bar-fill ${metGoal ? 'met' : ''}`}
                  style={{ height: `${Math.max(day.minutes > 0 ? 8 : 0, heightPct)}%` }}
                  title={`${day.label}: ${day.minutes} min, ${day.calories} kcal`}
                />
              </div>
              <span className={`bar-label ${day.label === 'Today' ? 'today' : ''}`}>{day.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
