import { Check, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATEGORIES, CATEGORY_LIST, toLocalDateISO } from '../data/presets';
import type { ActivityCategory, WorkoutEntry } from '../types/activity';
import { CategoryIcon } from './CategoryIcon';

interface LiveTimerProps {
  onSaveWorkout: (workout: Omit<WorkoutEntry, 'id' | 'createdAt'>) => void;
}

function formatClock(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function LiveTimer({ onSaveWorkout }: LiveTimerProps) {
  const [category, setCategory] = useState<ActivityCategory>('run');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning]);

  const meta = CATEGORIES[category];
  const estimatedMinutes = Math.max(1, Math.round(elapsedSeconds / 60));
  const estimatedCalories = Math.round((elapsedSeconds / 60) * meta.kcalPerMin);

  const handleFinish = () => {
    if (elapsedSeconds < 10) return;
    setIsRunning(false);
    onSaveWorkout({
      title: `${meta.label} Session`,
      category,
      durationMin: estimatedMinutes,
      calories: Math.max(1, estimatedCalories),
      dateISO: toLocalDateISO(),
      notes: `Tracked with Moveactive Live Timer (${formatClock(elapsedSeconds)}).`,
    });
    setElapsedSeconds(0);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <section className="card timer-card" aria-label="Live workout timer">
      <div className="card-header">
        <div>
          <h2>Live Workout Timer</h2>
          <p className="muted">Track your active session offline in real time</p>
        </div>
        {savedToast && <span className="pill-badge success">Session saved!</span>}
      </div>

      <div className="category-chips" role="radiogroup" aria-label="Activity type">
        {CATEGORY_LIST.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip ${category === item.id ? 'active' : ''}`}
            onClick={() => setCategory(item.id)}
            style={
              category === item.id
                ? { borderColor: item.accent, backgroundColor: item.bgTint, color: '#f8fafc' }
                : undefined
            }
          >
            <CategoryIcon category={item.id} size={15} />
            {item.label}
          </button>
        ))}
      </div>

      <div className="timer-display-box">
        <div className="timer-clock">{formatClock(elapsedSeconds)}</div>
        <div className="timer-estimates">
          <span>Est. burn: <strong>{estimatedCalories} kcal</strong></span>
          <span>•</span>
          <span>Rate: ~{meta.kcalPerMin} kcal/min</span>
        </div>
      </div>

      <div className="timer-controls">
        <button
          type="button"
          className={`btn ${isRunning ? 'btn-secondary' : 'btn-primary'} btn-lg`}
          onClick={() => setIsRunning((r) => !r)}
        >
          {isRunning ? <Pause size={18} /> : <Play size={18} />}
          {isRunning ? 'Pause' : elapsedSeconds > 0 ? 'Resume' : 'Start Session'}
        </button>

        <button
          type="button"
          className="btn btn-ghost btn-lg"
          onClick={() => {
            setIsRunning(false);
            setElapsedSeconds(0);
          }}
          disabled={elapsedSeconds === 0}
        >
          <RotateCcw size={18} />
          Reset
        </button>

        <button
          type="button"
          className="btn btn-accent btn-lg"
          onClick={handleFinish}
          disabled={elapsedSeconds < 10}
          title={elapsedSeconds < 10 ? 'Track at least 10 seconds to save' : 'Save session to log'}
        >
          <Check size={18} />
          Finish &amp; Log
        </button>
      </div>
    </section>
  );
}
