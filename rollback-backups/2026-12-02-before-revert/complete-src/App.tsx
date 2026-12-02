import { useMemo, useState } from 'react';
import {
  Activity,
  Download,
  History,
  LayoutDashboard,
  Plus,
  Settings2,
  Timer,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { GoalRings } from './components/GoalRings';
import { GoalSettingsModal } from './components/GoalSettingsModal';
import { InstallBanner } from './components/InstallBanner';
import { LiveTimer } from './components/LiveTimer';
import { LogWorkoutModal } from './components/LogWorkoutModal';
import { WeeklyChart } from './components/WeeklyChart';
import { WorkoutList } from './components/WorkoutList';
import { createSeedWorkouts, toLocalDateISO } from './data/presets';
import { usePwaInstall } from './hooks/usePwaInstall';
import type { ActiveTab, DailyGoals, WorkoutEntry } from './types/activity';
import {
  calculateStreak,
  exportWorkoutsAsJson,
  getLast7DaysSummary,
  loadGoals,
  loadWorkouts,
  saveGoals,
  saveWorkouts,
} from './utils/storage';

function getInitialAction(): { tab: ActiveTab; openLog: boolean } {
  if (typeof window === 'undefined') return { tab: 'dashboard', openLog: false };
  const params = new URLSearchParams(window.location.search);
  const action = params.get('action');
  if (action === 'timer') return { tab: 'timer', openLog: false };
  if (action === 'log') return { tab: 'dashboard', openLog: true };
  return { tab: 'dashboard', openLog: false };
}

export function App() {
  const initial = useMemo(() => getInitialAction(), []);
  const [activeTab, setActiveTab] = useState<ActiveTab>(initial.tab);
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>(() => loadWorkouts());
  const [goals, setGoals] = useState<DailyGoals>(() => loadGoals());
  const [logModalOpen, setLogModalOpen] = useState(initial.openLog);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [dismissedInstall, setDismissedInstall] = useState(false);

  const pwa = usePwaInstall();

  const todayISO = toLocalDateISO();

  const sortedWorkouts = useMemo(
    () =>
      [...workouts].sort((a, b) => {
        if (a.dateISO !== b.dateISO) return b.dateISO.localeCompare(a.dateISO);
        return b.createdAt - a.createdAt;
      }),
    [workouts]
  );

  const todayStats = useMemo(() => {
    return workouts
      .filter((w) => w.dateISO === todayISO)
      .reduce(
        (acc, w) => ({
          minutes: acc.minutes + w.durationMin,
          calories: acc.calories + w.calories,
        }),
        { minutes: 0, calories: 0 }
      );
  }, [workouts, todayISO]);

  const last7Days = useMemo(() => getLast7DaysSummary(workouts), [workouts]);
  const weeklyWorkouts = useMemo(
    () => last7Days.reduce((sum, day) => sum + day.count, 0),
    [last7Days]
  );
  const streakDays = useMemo(() => calculateStreak(workouts), [workouts]);

  const handleAddWorkout = (entry: Omit<WorkoutEntry, 'id' | 'createdAt'>) => {
    const newEntry: WorkoutEntry = {
      ...entry,
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `w-${Date.now()}`,
      createdAt: Date.now(),
    };
    const next = [newEntry, ...workouts];
    setWorkouts(next);
    saveWorkouts(next);
  };

  const handleDeleteWorkout = (id: string) => {
    const next = workouts.filter((w) => w.id !== id);
    setWorkouts(next);
    saveWorkouts(next);
  };

  const handleSaveGoals = (nextGoals: DailyGoals) => {
    setGoals(nextGoals);
    saveGoals(nextGoals);
  };

  const handleResetDemo = () => {
    const seeded = createSeedWorkouts();
    setWorkouts(seeded);
    saveWorkouts(seeded);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar__brand">
          <div className="brand-mark" aria-hidden="true">
            <Activity size={20} />
          </div>
          <div>
            <h1>Moveactive</h1>
            <span className="brand-sub">
              {pwa.isInstalled ? 'Installed PWA' : 'Activity & Workout Tracker'}
            </span>
          </div>
        </div>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <button
            type="button"
            className={`nav-tab ${activeTab === 'dashboard' ? 'nav-tab--active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={16} />
            Overview
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'timer' ? 'nav-tab--active' : ''}`}
            onClick={() => setActiveTab('timer')}
          >
            <Timer size={16} />
            Timer
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'history' ? 'nav-tab--active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <History size={16} />
            History
          </button>
        </nav>

        <div className="topbar__actions">
          <span
            className={`conn-pill ${pwa.isOnline ? 'conn-pill--online' : 'conn-pill--offline'}`}
            title={pwa.isOnline ? 'Online' : 'Offline mode'}
          >
            {pwa.isOnline ? <Wifi size={13} /> : <WifiOff size={13} />}
            <span className="hide-xs">{pwa.isOnline ? 'Online' : 'Offline'}</span>
          </span>

          {pwa.canPromptInstall && (
            <button
              type="button"
              className="btn btn--emerald-outline btn--sm"
              onClick={() => void pwa.promptInstall()}
            >
              <Download size={15} />
              <span className="hide-xs">Install</span>
            </button>
          )}

          <button
            type="button"
            className="icon-btn"
            onClick={() => setSettingsOpen(true)}
            aria-label="Goal settings"
            title="Goals & offline backup"
          >
            <Settings2 size={18} />
          </button>

          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setLogModalOpen(true)}
          >
            <Plus size={16} />
            Log Workout
          </button>
        </div>
      </header>

      <main className="main-content">
        <InstallBanner
          canPromptInstall={pwa.canPromptInstall}
          isInstalled={pwa.isInstalled}
          isIosSafari={pwa.isIosSafari}
          isOnline={pwa.isOnline}
          offlineReady={pwa.offlineReady}
          needRefresh={pwa.needRefresh}
          dismissedInstall={dismissedInstall}
          onInstall={() => void pwa.promptInstall()}
          onDismissInstall={() => setDismissedInstall(true)}
          onUpdateApp={() => void pwa.updateServiceWorker(true)}
          onDismissUpdate={pwa.dismissUpdate}
          onDismissOfflineReady={pwa.dismissOfflineReady}
        />

        {activeTab === 'dashboard' && (
          <div className="dashboard-stack">
            <GoalRings
              todayMinutes={todayStats.minutes}
              todayCalories={todayStats.calories}
              weeklyWorkouts={weeklyWorkouts}
              streakDays={streakDays}
              goals={goals}
            />

            <div className="two-col-grid">
              <WeeklyChart days={last7Days} targetMinutes={goals.activeMinutes} />
              <LiveTimer onSaveWorkout={handleAddWorkout} />
            </div>

            <WorkoutList
              workouts={sortedWorkouts}
              onDelete={handleDeleteWorkout}
              title="Recent Workouts"
              limit={5}
            />
          </div>
        )}

        {activeTab === 'timer' && (
          <div className="single-focus">
            <LiveTimer onSaveWorkout={handleAddWorkout} />
            <WorkoutList
              workouts={sortedWorkouts}
              onDelete={handleDeleteWorkout}
              title="Latest Logged Sessions"
              limit={3}
            />
          </div>
        )}

        {activeTab === 'history' && (
          <WorkoutList
            workouts={sortedWorkouts}
            onDelete={handleDeleteWorkout}
            title="All Workouts"
            showFilter
          />
        )}
      </main>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <button
          type="button"
          className={`mobile-nav-item ${activeTab === 'dashboard' ? 'mobile-nav-item--active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={20} />
          <span>Overview</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-item ${activeTab === 'timer' ? 'mobile-nav-item--active' : ''}`}
          onClick={() => setActiveTab('timer')}
        >
          <Timer size={20} />
          <span>Timer</span>
        </button>
        <button
          type="button"
          className="mobile-nav-fab"
          onClick={() => setLogModalOpen(true)}
          aria-label="Log Workout"
        >
          <Plus size={22} />
        </button>
        <button
          type="button"
          className={`mobile-nav-item ${activeTab === 'history' ? 'mobile-nav-item--active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <History size={20} />
          <span>History</span>
        </button>
        <button
          type="button"
          className="mobile-nav-item"
          onClick={() => setSettingsOpen(true)}
        >
          <Settings2 size={20} />
          <span>Goals</span>
        </button>
      </nav>

      <LogWorkoutModal
        open={logModalOpen}
        onClose={() => setLogModalOpen(false)}
        onAdd={handleAddWorkout}
      />

      <GoalSettingsModal
        open={settingsOpen}
        goals={goals}
        onClose={() => setSettingsOpen(false)}
        onSaveGoals={handleSaveGoals}
        onExportData={() => exportWorkoutsAsJson(sortedWorkouts, goals)}
        onResetDemoData={handleResetDemo}
      />
    </div>
  );
}

export default App;
