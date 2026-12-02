import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES, CATEGORY_LIST, toLocalDateISO } from '../data/presets';
import type { ActivityCategory, WorkoutEntry } from '../types/activity';
import { CategoryIcon } from './CategoryIcon';

interface LogWorkoutModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (entry: Omit<WorkoutEntry, 'id' | 'createdAt'>) => void;
}

export function LogWorkoutModal({ open, onClose, onAdd }: LogWorkoutModalProps) {
  const [category, setCategory] = useState<ActivityCategory>('run');
  const [title, setTitle] = useState(CATEGORIES.run.defaultTitle);
  const [durationMin, setDurationMin] = useState(30);
  const [calories, setCalories] = useState(Math.round(30 * CATEGORIES.run.kcalPerMin));
  const [caloriesManual, setCaloriesManual] = useState(false);
  const [distanceKm, setDistanceKm] = useState('');
  const [dateISO, setDateISO] = useState(() => toLocalDateISO());
  const [notes, setNotes] = useState('');

  if (!open) return null;

  const meta = CATEGORIES[category];

  const handleCategoryChange = (next: ActivityCategory) => {
    const prevMeta = CATEGORIES[category];
    const nextMeta = CATEGORIES[next];
    setCategory(next);
    if (!title.trim() || title === prevMeta.defaultTitle) {
      setTitle(nextMeta.defaultTitle);
    }
    if (!caloriesManual) {
      setCalories(Math.max(1, Math.round(durationMin * nextMeta.kcalPerMin)));
    }
  };

  const handleDurationChange = (nextDuration: number) => {
    const safe = Number.isFinite(nextDuration) ? Math.max(1, nextDuration) : 1;
    setDurationMin(safe);
    if (!caloriesManual) {
      setCalories(Math.max(1, Math.round(safe * meta.kcalPerMin)));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsedDistance = parseFloat(distanceKm);
    onAdd({
      title: title.trim() || meta.defaultTitle,
      category,
      durationMin,
      calories: Math.max(1, calories),
      distanceKm: meta.hasDistance && Number.isFinite(parsedDistance) && parsedDistance > 0 ? parsedDistance : undefined,
      dateISO: dateISO || toLocalDateISO(),
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="log-modal-title">
      <div className="modal">
        <div className="modal__header">
          <h2 id="log-modal-title">Log Workout</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="field">
            <label>Activity Type</label>
            <div className="category-pills">
              {CATEGORY_LIST.map((item) => {
                const active = item.id === category;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`pill ${active ? 'pill--active' : ''}`}
                    onClick={() => handleCategoryChange(item.id)}
                    style={active ? { borderColor: item.accent, background: item.bgTint } : undefined}
                  >
                    <CategoryIcon category={item.id} size={15} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <label htmlFor="workout-title">Session Title</label>
            <input
              id="workout-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={meta.defaultTitle}
              maxLength={60}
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
                onChange={(e) => handleDurationChange(Number(e.target.value))}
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
                  setCaloriesManual(true);
                  setCalories(Math.max(1, Number(e.target.value) || 1));
                }}
                required
              />
            </div>
          </div>

          <div className="field-row">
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
          </div>

          <div className="field">
            <label htmlFor="workout-notes">Notes (optional)</label>
            <textarea
              id="workout-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did it feel? Pace, sets, or highlights..."
              maxLength={200}
            />
          </div>

          <div className="modal__footer">
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Save Workout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
