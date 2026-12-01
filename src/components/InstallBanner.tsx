import { CheckCircle2, Download, RefreshCw, Share, Smartphone, X } from 'lucide-react';

interface InstallBannerProps {
  canPromptInstall: boolean;
  isInstalled: boolean;
  isIosSafari: boolean;
  offlineReady: boolean;
  needRefresh: boolean;
  bannerDismissed: boolean;
  onInstall: () => void;
  onDismissBanner: () => void;
  onUpdateApp: () => void;
  onDismissUpdate: () => void;
  onDismissOfflineReady: () => void;
}

export function InstallBanner({
  canPromptInstall,
  isInstalled,
  isIosSafari,
  offlineReady,
  needRefresh,
  bannerDismissed,
  onInstall,
  onDismissBanner,
  onUpdateApp,
  onDismissUpdate,
  onDismissOfflineReady,
}: InstallBannerProps) {
  return (
    <div className="pwa-banners">
      {needRefresh && (
        <div className="banner banner-update" role="status">
          <div className="banner-content">
            <RefreshCw size={18} className="banner-icon" />
            <div>
              <strong>Update available</strong>
              <span>Reload to apply the latest Moveactive features.</span>
            </div>
          </div>
          <div className="banner-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={onUpdateApp}>
              Reload
            </button>
            <button type="button" className="icon-btn" onClick={onDismissUpdate} aria-label="Dismiss update">
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {offlineReady && (
        <div className="banner banner-offline-ready" role="status">
          <div className="banner-content">
            <CheckCircle2 size={18} className="banner-icon" />
            <div>
              <strong>Ready for offline use</strong>
              <span>Moveactive is cached locally and works without an internet connection.</span>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onDismissOfflineReady} aria-label="Dismiss notice">
            <X size={16} />
          </button>
        </div>
      )}

      {!isInstalled && !bannerDismissed && (canPromptInstall || isIosSafari) && (
        <div className="banner banner-install">
          <div className="banner-content">
            <div className="install-badge">
              <Smartphone size={20} />
            </div>
            <div>
              <strong>Install Moveactive App</strong>
              {canPromptInstall ? (
                <span>Add to your home screen or desktop for instant launch and offline tracking.</span>
              ) : (
                <span>
                  Tap <Share size={13} className="inline-icon" /> <strong>Share</strong> in Safari, then choose{' '}
                  <strong>Add to Home Screen</strong>.
                </span>
              )}
            </div>
          </div>
          <div className="banner-actions">
            {canPromptInstall && (
              <button type="button" className="btn btn-primary btn-sm" onClick={onInstall}>
                <Download size={15} />
                Install
              </button>
            )}
            <button type="button" className="icon-btn" onClick={onDismissBanner} aria-label="Dismiss install banner">
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
