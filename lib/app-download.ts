export const APK_BANNER_DISMISS_KEY = "kvideo-apk-banner-dismissed";

export function resolveApkDownloadUrl(env: string | undefined): string | undefined {
  const trimmed = env?.trim();
  return trimmed ? trimmed : undefined;
}

export function isAndroidUA(userAgent: string): boolean {
  return /android/i.test(userAgent);
}

export function shouldShowDownloadBanner(
  isAndroid: boolean,
  dismissedDate: string | null,
  today: string
): boolean {
  return isAndroid && dismissedDate !== today;
}

export function todayKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
