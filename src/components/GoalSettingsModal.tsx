import { Download, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import type { DailyGoals } from '../types/activity';

interface GoalSettingsModalProps {
  isOpen: boolean;
  goals: DailyGoals;
  onClose: () => void;
  onSaveGoals: (goals: DailyGoals) => void;
  onExportData: () => void;
  onResetSampleData: () => void;
}

export function GoalSettingsModal({
  isOpen,
  goals,
  onClose,
  onSaveGoals,
  onExportData,
  onResetSampleData,
}: GoalSettingsModalProps) {
  const [activeMinutes, setActiveMinutes] = useState(String(goals.activeMinutes));
  const [calories, setCalories] = useState(String(goals.calories));
  const [weeklyWorkouts, setWeeklyWorkouts] = useState(String(goals.weeklyWorkouts));

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveGoals({
      activeMinutes: Math.max(10, Number(activeMinutes) || 45),
      calories: Math.max(50, Number(calories) || 450),
      weeklyWorkouts: Math.max(1, Math.min(14, Number(weeklyWorkouts) || 5)),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="goals-modal-title">
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="goals-modal-title">Goals &amp; Offline Data</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="field">
            <label htmlFor="goal-minutes">Daily Active Minutes Goal</label>
            <input
              id="goal-minutes"
              type="number"
              min={10}
              max={300}
              value={activeMinutes}
              onChange={(e) => setActiveMinutes(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="goal-calories">Daily Calorie Burn Target (kcal)</label>
            <input
              id="goal-calories"
              type="number"
              min={50}
              max={4000}
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="goal-weekly">Weekly Sessions Target</label>
            <input
              id="goal-weekly"
              type="number"
              min={1}
              max={14}
              value={weeklyWorkouts}
              onChange={(e) => setWeeklyWorkouts(e.target.value)}
            />
          </div>

          <div className="data-actions">
            <button type="button" className="btn btn-secondary btn-sm" onClick={onExportData}>
              <Download size={15} />
              Export JSON
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                onResetSampleData();
                onClose();
              }}
            >
              <RotateCcw size={15} />
              Restore Demo Data
            </button>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Goals
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
