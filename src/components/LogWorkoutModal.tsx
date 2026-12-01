import { X } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES, CATEGORY_LIST, toLocalDateISO } from '../data/presets';
import type { ActivityCategory, WorkoutEntry } from '../types/activity';
import { CategoryIcon } from './CategoryIcon';

interface LogWorkoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (workout: Omit<WorkoutEntry, 'id' | 'createdAt'>) => void;
}

export function LogWorkoutModal({ isOpen, onClose, onAdd }: LogWorkoutModalProps) {
  const [category, setCategory] = useState<ActivityCategory>('run');
  const [title, setTitle] = useState(CATEGORIES.run.defaultTitle);
  const [durationMin, setDurationMin] = useState('30');
  const [calories, setCalories] = useState(String(Math.round(30 * CATEGORIES.run.kcalPerMin)));
  const [caloriesEdited, setCaloriesEdited] = useState(false);
  const [distanceKm, setDistanceKm] = useState('');
  const [dateISO, setDateISO] = useState(() => toLocalDateISO());
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const meta = CATEGORIES[category];

  const handleCategoryChange = (nextCategory: ActivityCategory) => {
    const prevDefault = CATEGORIES[category].defaultTitle;
    const nextMeta = CATEGORIES[nextCategory];
    setCategory(nextCategory);
    if (!title.trim() || title === prevDefault) {
      setTitle(nextMeta.defaultTitle);
    }
    if (!caloriesEdited) {
      const mins = Math.max(1, Number(durationMin) || 0);
      setCalories(String(Math.round(mins * nextMeta.kcalPerMin)));
    }
  };

  const handleDurationChange = (value: string) => {
    setDurationMin(value);
    if (!caloriesEdited) {
      const mins = Math.max(0, Number(value) || 0);
      setCalories(String(Math.round(mins * meta.kcalPerMin)));
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsedDuration = Math.max(1, Math.round(Number(durationMin) || 0));
    const parsedCalories = Math.max(1, Math.round(Number(calories) || 0));
    const parsedDistance = meta.hasDistance && distanceKm ? Number(distanceKm) : undefined;

    onAdd({
      title: title.trim() || meta.defaultTitle,
      category,
      durationMin: parsedDuration,
      calories: parsedCalories,
      distanceKm: parsedDistance && parsedDistance > 0 ? parsedDistance : undefined,
      dateISO: dateISO || toLocalDateISO(),
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="log-modal-title">
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="log-modal-title">Log Workout</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="field">
            <label>Activity Type</label>
            <div className="category-chips">
              {CATEGORY_LIST.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`chip ${category === item.id ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(item.id)}
                  style={
                    category === item.id
                      ? { borderColor: item.accent, backgroundColor: item.bgTint, color: '#f8fafc' }
                      : undefined
                  }
                >
                  <CategoryIcon category={item.id} size={14} />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="workout-title">Title</label>
            <input
              id="workout-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={meta.defaultTitle}
              required
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="workout-duration">Duration (min)</label>
              <input
                id="workout-duration"
                type="number"
                min={1}
                max={600}
                value={durationMin}
                onChange={(e) => handleDurationChange(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="workout-calories">Calories (kcal)</label>
              <input
                id="workout-calories"
                type="number"
                min={1}
                max={5000}
                value={calories}
                onChange={(e) => {
                  setCaloriesEdited(true);
                  setCalories(e.target.value);
                }}
                required
              />
            </div>
          </div>

          <div className="field-row">
            {meta.hasDistance && (
              <div className="field">
                <label htmlFor="workout-distance">Distance (km, optional)</label>
                <input
                  id="workout-distance"
                  type="number"
                  step="0.1"
                  min={0}
                  max={500}
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(e.target.value)}
                  placeholder="e.g. 5.0"
                />
              </div>
            )}
            <div className="field">
              <label htmlFor="workout-date">Date</label>
              <input
                id="workout-date"
                type="date"
                value={dateISO}
                onChange={(e) => setDateISO(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="workout-notes">Notes (optional)</label>
            <textarea
              id="workout-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did the session feel?"
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Workout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
