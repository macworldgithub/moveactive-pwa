import { useState, type FormEvent } from 'react';
import { Download, RotateCcw, X } from 'lucide-react';
import type { DailyGoals } from '../types/activity';

interface GoalSettingsModalProps {
  open: boolean;
  goals: DailyGoals;
  onClose: () => void;
  onSaveGoals: (next: DailyGoals) => void;
  onExportData: () => void;
  onResetDemoData: () => void;
}

export function GoalSettingsModal({
  open,
  goals,
  onClose,
  onSaveGoals,
  onExportData,
  onResetDemoData,
}: GoalSettingsModalProps) {
  const [activeMinutes, setActiveMinutes] = useState(goals.activeMinutes);
  const [calories, setCalories] = useState(goals.calories);
  const [weeklyWorkouts, setWeeklyWorkouts] = useState(goals.weeklyWorkouts);

  if (!open) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSaveGoals({
      activeMinutes: Math.max(5, activeMinutes),
      calories: Math.max(50, calories),
      weeklyWorkouts: Math.max(1, weeklyWorkouts),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="goals-modal-title">
      <div className="modal">
        <div className="modal__header">
          <h2 id="goals-modal-title">Goals &amp; Offline Data</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="field">
            <label htmlFor="goal-minutes">Daily Active Minutes Goal</label>
            <input
              id="goal-minutes"
              type="number"
              min={5}
              max={300}
              value={activeMinutes}
              onChange={(e) => setActiveMinutes(Number(e.target.value))}
            />
          </div>

          <div className="field">
            <label htmlFor="goal-calories">Daily Calorie Burn Goal (kcal)</label>
            <input
              id="goal-calories"
              type="number"
              min={50}
              max={4000}
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
            />
          </div>

          <div className="field">
            <label htmlFor="goal-weekly">Weekly Sessions Goal</label>
            <input
              id="goal-weekly"
              type="number"
              min={1}
              max={21}
              value={weeklyWorkouts}
              onChange={(e) => setWeeklyWorkouts(Number(e.target.value))}
            />
          </div>

          <div className="settings-tools">
            <button type="button" className="btn btn--secondary btn--sm" onClick={onExportData}>
              <Download size={15} />
              Export JSON Backup
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => {
                onResetDemoData();
                onClose();
              }}
            >
              <RotateCcw size={15} />
              Restore Demo Data
            </button>
          </div>

          <div className="modal__footer">
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Save Goals
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
