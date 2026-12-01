import { Info, MonitorPlay, RotateCw } from 'lucide-react';
import type { Perspective } from '../types/demo';

interface ExperienceBarProps {
  perspective: Perspective;
  onChangePerspective: (perspective: Perspective) => void;
  onOpenInfo: () => void;
  onResetDemo: () => void;
}

const ROLES: { id: Perspective; label: string }[] = [
  { id: 'admin', label: 'Admin' },
  { id: 'studio', label: 'Studio' },
  { id: 'user', label: 'User' },
];

export function ExperienceBar({
  perspective,
  onChangePerspective,
  onOpenInfo,
  onResetDemo,
}: ExperienceBarProps) {
  return (
    <header className="ma-experience-bar">
      <div className="ma-experience-inner">
        <div className="ma-exp-top-row">
          <div className="ma-exp-title-group">
            <span className="ma-exp-icon" aria-hidden="true">
              <MonitorPlay size={19} strokeWidth={1.75} />
            </span>
            <div>
              <div className="ma-exp-eyebrow">THE MOVEACTIVE EXPERIENCE</div>
              <div className="ma-exp-sub">Interactive demo · No live transactions</div>
            </div>
          </div>

          <div className="ma-exp-actions">
            <button
              type="button"
              className="ma-icon-circle-btn"
              onClick={onOpenInfo}
              aria-label="About this interactive demo"
              title="About this demo"
            >
              <Info size={18} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              className="ma-icon-circle-btn"
              onClick={onResetDemo}
              aria-label="Reset demo state"
              title="Reset shared demo"
            >
              <RotateCw size={17} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <nav className="ma-role-track" aria-label="Experience perspective">
          {ROLES.map((role) => (
            <button
              key={role.id}
              type="button"
              className={`ma-role-btn ${perspective === role.id ? 'active' : ''}`}
              onClick={() => onChangePerspective(role.id)}
              aria-pressed={perspective === role.id}
            >
              {role.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
