import { CheckCircle2, Download, RefreshCw, Share, Smartphone, WifiOff, X } from 'lucide-react';

interface InstallBannerProps {
  canPromptInstall: boolean;
  isInstalled: boolean;
  isIosSafari: boolean;
  isOnline: boolean;
  offlineReady: boolean;
  needRefresh: boolean;
  dismissedInstall: boolean;
  onInstall: () => void;
  onDismissInstall: () => void;
  onUpdateApp: () => void;
  onDismissUpdate: () => void;
  onDismissOfflineReady: () => void;
}

export function InstallBanner({
  canPromptInstall,
  isInstalled,
  isIosSafari,
  isOnline,
  offlineReady,
  needRefresh,
  dismissedInstall,
  onInstall,
  onDismissInstall,
  onUpdateApp,
  onDismissUpdate,
  onDismissOfflineReady,
}: InstallBannerProps) {
  return (
    <div className="banner-stack">
      {!isOnline && (
        <div className="status-banner status-banner--offline" role="status">
          <div className="status-banner__content">
            <WifiOff size={16} />
            <span>You are offline. Workouts are saved locally on this device.</span>
          </div>
        </div>
      )}

      {needRefresh && (
        <div className="status-banner status-banner--update" role="status">
          <div className="status-banner__content">
            <RefreshCw size={16} />
            <span>A new version of Moveactive is ready.</span>
          </div>
          <div className="status-banner__actions">
            <button type="button" className="btn btn--sm btn--primary" onClick={onUpdateApp}>
              Reload
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onDismissUpdate}
              aria-label="Dismiss update notification"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {offlineReady && !needRefresh && (
        <div className="status-banner status-banner--ready" role="status">
          <div className="status-banner__content">
            <CheckCircle2 size={16} />
            <span>Moveactive is cached and ready to work offline.</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onDismissOfflineReady}
            aria-label="Dismiss offline ready notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {!isInstalled && !dismissedInstall && (canPromptInstall || isIosSafari) && (
        <div className="install-card" role="region" aria-label="Install Moveactive app">
          <div className="install-card__icon">
            <Smartphone size={22} />
          </div>
          <div className="install-card__body">
            <h3>Install Moveactive</h3>
            {canPromptInstall ? (
              <p>Add to your home screen or desktop for instant launch and full offline tracking.</p>
            ) : (
              <p>
                In Safari, tap <Share size={14} className="inline-icon" /> <strong>Share</strong> and
                select <strong>Add to Home Screen</strong>.
              </p>
            )}
          </div>
          <div className="install-card__actions">
            {canPromptInstall && (
              <button type="button" className="btn btn--primary btn--sm" onClick={onInstall}>
                <Download size={15} />
                Install App
              </button>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={onDismissInstall}
              aria-label="Dismiss install prompt"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
