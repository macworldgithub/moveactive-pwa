import { useEffect, useRef, useState } from 'react';
import { Check, Pause, Play, RotateCcw } from 'lucide-react';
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
  const [elapsedSec, setElapsedSec] = useState(0);
  const [running, setRunning] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const accumulatedMsRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    const startedAt = Date.now();
    const id = window.setInterval(() => {
      const totalMs = accumulatedMsRef.current + (Date.now() - startedAt);
      setElapsedSec(Math.floor(totalMs / 1000));
    }, 250);
    return () => {
      accumulatedMsRef.current += Date.now() - startedAt;
      window.clearInterval(id);
    };
  }, [running]);

  const meta = CATEGORIES[category];
  const estimatedCalories = Math.max(0, Math.round((elapsedSec / 60) * meta.kcalPerMin));

  const handleReset = () => {
    setRunning(false);
    accumulatedMsRef.current = 0;
    setElapsedSec(0);
  };

  const handleFinishAndSave = () => {
    const minutes = Math.max(1, Math.round(elapsedSec / 60));
    const calories = Math.max(Math.round(meta.kcalPerMin), estimatedCalories);
    onSaveWorkout({
      title: meta.defaultTitle,
      category,
      durationMin: minutes,
      calories,
      dateISO: toLocalDateISO(),
      notes: `Tracked with live timer (${formatClock(elapsedSec)}).`,
    });
    handleReset();
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <section className="card timer-card" aria-label="Live workout timer">
      <div className="card__header">
        <div>
          <h2>Live Workout Timer</h2>
          <p className="muted">Runs offline and logs calories automatically</p>
        </div>
        {savedNotice && <span className="chip chip--success">Workout logged!</span>}
      </div>

      <div className="category-pills" role="radiogroup" aria-label="Select workout type">
        {CATEGORY_LIST.map((item) => {
          const active = item.id === category;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              className={`pill ${active ? 'pill--active' : ''}`}
              onClick={() => setCategory(item.id)}
              style={active ? { borderColor: item.accent, background: item.bgTint } : undefined}
            >
              <CategoryIcon category={item.id} size={15} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="timer-display">
        <div className="timer-clock">{formatClock(elapsedSec)}</div>
        <div className="timer-stats">
          <span>{meta.label}</span>
          <span>•</span>
          <span>~{estimatedCalories} kcal burned</span>
        </div>
      </div>

      <div className="timer-controls">
        <button
          type="button"
          className="btn btn--secondary"
          onClick={handleReset}
          disabled={elapsedSec === 0 && !running}
        >
          <RotateCcw size={16} />
          Reset
        </button>

        <button
          type="button"
          className={`btn ${running ? 'btn--amber' : 'btn--primary'} btn--lg`}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? <Pause size={18} /> : <Play size={18} />}
          {running ? 'Pause' : elapsedSec > 0 ? 'Resume' : 'Start Session'}
        </button>

        <button
          type="button"
          className="btn btn--emerald-outline"
          onClick={handleFinishAndSave}
          disabled={elapsedSec < 5}
          title={elapsedSec < 5 ? 'Run timer for at least 5 seconds to log' : 'Finish and save'}
        >
          <Check size={16} />
          Finish &amp; Log
        </button>
      </div>
    </section>
  );
}
