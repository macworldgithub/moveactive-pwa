import { Calendar, Clock, Flame, MapPin, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES, CATEGORY_LIST, toLocalDateISO } from '../data/presets';
import type { ActivityCategory, WorkoutEntry } from '../types/activity';
import { CategoryIcon } from './CategoryIcon';

interface WorkoutListProps {
  workouts: WorkoutEntry[];
  onDelete: (id: string) => void;
  title?: string;
  limit?: number;
}

export function WorkoutList({ workouts, onDelete, title = 'Recent Workouts', limit }: WorkoutListProps) {
  const [filter, setFilter] = useState<ActivityCategory | 'all'>('all');

  const todayISO = toLocalDateISO();
  const filtered = workouts
    .filter((w) => filter === 'all' || w.category === filter)
    .sort((a, b) => (a.dateISO === b.dateISO ? b.createdAt - a.createdAt : b.dateISO.localeCompare(a.dateISO)));

  const visible = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="card" aria-label={title}>
      <div className="card-header">
        <div>
          <h2>{title}</h2>
          <p className="muted">{filtered.length} logged {filtered.length === 1 ? 'session' : 'sessions'}</p>
        </div>
      </div>

      <div className="filter-row">
        <button
          type="button"
          className={`chip chip-sm ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        {CATEGORY_LIST.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`chip chip-sm ${filter === cat.id ? 'active' : ''}`}
            onClick={() => setFilter(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">
          <p>No workouts match this filter yet. Tap <strong>Log Workout</strong> to record your next session.</p>
        </div>
      ) : (
        <ul className="workout-list">
          {visible.map((workout) => {
            const meta = CATEGORIES[workout.category];
            return (
              <li key={workout.id} className="workout-item">
                <div
                  className="workout-icon"
                  style={{ backgroundColor: meta.bgTint, color: meta.accent }}
                >
                  <CategoryIcon category={workout.category} size={20} />
                </div>

                <div className="workout-main">
                  <div className="workout-top">
                    <strong>{workout.title}</strong>
                    <span className="workout-category-tag" style={{ color: meta.accent }}>
                      {meta.label}
                    </span>
                  </div>

                  <div className="workout-metrics">
                    <span>
                      <Clock size={13} /> {workout.durationMin} min
                    </span>
                    <span>
                      <Flame size={13} /> {workout.calories} kcal
                    </span>
                    {workout.distanceKm !== undefined && (
                      <span>
                        <MapPin size={13} /> {workout.distanceKm} km
                      </span>
                    )}
                    <span>
                      <Calendar size={13} /> {workout.dateISO === todayISO ? 'Today' : workout.dateISO}
                    </span>
                  </div>

                  {workout.notes && <p className="workout-notes">{workout.notes}</p>}
                </div>

                <button
                  type="button"
                  className="icon-btn danger"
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
