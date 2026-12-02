import { useState } from 'react';
import { Calendar, Flame, MapPin, Timer, Trash2 } from 'lucide-react';
import { CATEGORIES, CATEGORY_LIST } from '../data/presets';
import type { ActivityCategory, WorkoutEntry } from '../types/activity';
import { CategoryIcon } from './CategoryIcon';

interface WorkoutListProps {
  workouts: WorkoutEntry[];
  onDelete: (id: string) => void;
  title?: string;
  limit?: number;
  showFilter?: boolean;
}

function formatReadableDate(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  if (!y || !m || !d) return dateISO;
  const date = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  }).format(date);
}

export function WorkoutList({
  workouts,
  onDelete,
  title = 'Recent Workouts',
  limit,
  showFilter = false,
}: WorkoutListProps) {
  const [filter, setFilter] = useState<ActivityCategory | 'all'>('all');

  const filtered =
    filter === 'all' ? workouts : workouts.filter((w) => w.category === filter);
  const visible = typeof limit === 'number' ? filtered.slice(0, limit) : filtered;

  return (
    <section className="card" aria-label={title}>
      <div className="card__header">
        <div>
          <h2>{title}</h2>
          <p className="muted">
            {filtered.length} {filtered.length === 1 ? 'session' : 'sessions'} stored offline
          </p>
        </div>
      </div>

      {showFilter && (
        <div className="category-pills category-pills--compact">
          <button
            type="button"
            className={`pill ${filter === 'all' ? 'pill--active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          {CATEGORY_LIST.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`pill ${filter === item.id ? 'pill--active' : ''}`}
              onClick={() => setFilter(item.id)}
            >
              <CategoryIcon category={item.id} size={14} />
              {item.label}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <div className="empty-state">
          <p>No workouts logged here yet.</p>
          <p className="muted">Tap “Log Workout” or start the live timer to record your first session.</p>
        </div>
      ) : (
        <ul className="workout-list">
          {visible.map((workout) => {
            const meta = CATEGORIES[workout.category];
            return (
              <li key={workout.id} className="workout-item">
                <div
                  className="workout-item__badge"
                  style={{ color: meta.accent, background: meta.bgTint }}
                >
                  <CategoryIcon category={workout.category} size={19} />
                </div>

                <div className="workout-item__main">
                  <div className="workout-item__top">
                    <strong>{workout.title}</strong>
                    <span className="workout-item__date">
                      <Calendar size={12} /> {formatReadableDate(workout.dateISO)}
                    </span>
                  </div>
                  <div className="workout-item__metrics">
                    <span>
                      <Timer size={13} /> {workout.durationMin} min
                    </span>
                    <span>
                      <Flame size={13} /> {workout.calories} kcal
                    </span>
                    {typeof workout.distanceKm === 'number' && (
                      <span>
                        <MapPin size={13} /> {workout.distanceKm} km
                      </span>
                    )}
                  </div>
                  {workout.notes && <p className="workout-item__notes">{workout.notes}</p>}
                </div>

                <button
                  type="button"
                  className="icon-btn icon-btn--danger"
                  onClick={() => onDelete(workout.id)}
                  aria-label={`Delete ${workout.title}`}
                  title="Delete workout"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
