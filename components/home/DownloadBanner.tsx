'use client';

import { useSyncExternalStore } from 'react';
import { Icons } from '@/components/ui/Icon';
import {
  APK_BANNER_DISMISS_KEY,
  isAndroidUA,
  shouldShowDownloadBanner,
  todayKey,
} from '@/lib/app-download';

const DISMISS_EVENT = 'kvideo-apk-banner-dismiss';

function subscribe(onChange: () => void) {
  window.addEventListener(DISMISS_EVENT, onChange);
  return () => window.removeEventListener(DISMISS_EVENT, onChange);
}

function dismissApkBanner() {
  localStorage.setItem(APK_BANNER_DISMISS_KEY, todayKey());
  window.dispatchEvent(new Event(DISMISS_EVENT));
}

export function DownloadBanner({ url }: { url?: string }) {
  const visible = useSyncExternalStore(
    subscribe,
    () => {
      if (!url) return false;
      if (!isAndroidUA(navigator.userAgent)) return false;
      return shouldShowDownloadBanner(
        true,
        localStorage.getItem(APK_BANNER_DISMISS_KEY),
        todayKey()
      );
    },
    () => false
  );

  if (!url || !visible) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 mb-2">
      <div className="flex items-center justify-between gap-3 bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-[var(--shadow-sm)] rounded-[var(--radius-2xl)] px-4 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent-color)_12%,transparent)] text-[var(--accent-color)] flex-shrink-0">
            <Icons.Download size={18} />
          </span>
          <p className="text-sm text-[var(--text-color)] truncate">
            KVideo App 已上线，安装到手机观看更流畅
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-[var(--accent-color)] text-white text-sm font-semibold hover:opacity-90 active:scale-95 transition-all"
          >
            立即下载
          </a>
          <button
            type="button"
            aria-label="关闭下载提示"
            onClick={dismissApkBanner}
            className="w-8 h-8 flex items-center justify-center rounded-full text-[var(--text-color-secondary)] hover:bg-[color-mix(in_srgb,var(--accent-color)_10%,transparent)] transition-all"
          >
            <Icons.X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
