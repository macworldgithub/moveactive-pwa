import { X } from 'lucide-react';

interface DemoInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReset: () => void;
}

export function DemoInfoModal({ isOpen, onClose, onReset }: DemoInfoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="ma-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="demo-info-title">
      <div className="ma-modal">
        <div className="ma-modal-head">
          <h2 id="demo-info-title" className="ma-card-title">
            The MoveActive Experience
          </h2>
          <button type="button" className="ma-icon-circle-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <p className="ma-card-subtitle" style={{ marginTop: 0 }}>
          This interactive demo illustrates how the MoveActive platform connects administrators, studio
          partners, and community members in one shared state.
        </p>

        <div className="ma-activity-list" style={{ marginTop: 16 }}>
          <div className="ma-activity-item">
            <div className="ma-activity-main">
              <span className="ma-activity-title">Admin perspective</span>
              <span className="ma-activity-meta">
                Review partner applications, browse curated movement content, and monitor shared demo state.
              </span>
            </div>
          </div>
          <div className="ma-activity-item">
            <div className="ma-activity-main">
              <span className="ma-activity-title">Studio &amp; User perspectives</span>
              <span className="ma-activity-meta">
                Complete a session or place a demo order to see Demo orders, sessions, and activity update live.
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
          <button
            type="button"
            className="ma-btn-soft"
            onClick={() => {
              onReset();
              onClose();
            }}
          >
            Reset demo
          </button>
          <button type="button" className="ma-btn-plum" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
