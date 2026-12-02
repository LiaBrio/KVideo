import { test } from "node:test";
import assert from "node:assert/strict";
import {
  resolveApkDownloadUrl,
  isAndroidUA,
  shouldShowDownloadBanner,
  todayKey,
  APK_BANNER_DISMISS_KEY,
} from "./app-download.ts";

test("resolveApkDownloadUrl returns trimmed url when env is set", () => {
  assert.equal(resolveApkDownloadUrl("  https://xxx.lanzouo.com/abc  "), "https://xxx.lanzouo.com/abc");
});

test("resolveApkDownloadUrl returns undefined when env missing", () => {
  assert.equal(resolveApkDownloadUrl(undefined), undefined);
});

test("resolveApkDownloadUrl returns undefined when env is blank", () => {
  assert.equal(resolveApkDownloadUrl("   "), undefined);
});

test("isAndroidUA detects android user agents", () => {
  assert.equal(
    isAndroidUA("Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36"),
    true
  );
});

test("isAndroidUA rejects iphone user agents", () => {
  assert.equal(
    isAndroidUA("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148"),
    false
  );
});

test("isAndroidUA rejects desktop user agents", () => {
  assert.equal(
    isAndroidUA("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0 Safari/537.36"),
    false
  );
});

test("shouldShowDownloadBanner shows for android when not dismissed today", () => {
  assert.equal(shouldShowDownloadBanner(true, null, "2026-12-02"), true);
});

test("shouldShowDownloadBanner hides when dismissed today", () => {
  assert.equal(shouldShowDownloadBanner(true, "2026-12-02", "2026-12-02"), false);
});

test("shouldShowDownloadBanner shows again on a new day", () => {
  assert.equal(shouldShowDownloadBanner(true, "2026-12-01", "2026-12-02"), true);
});

test("shouldShowDownloadBanner never shows for non-android", () => {
  assert.equal(shouldShowDownloadBanner(false, null, "2026-12-02"), false);
});

test("todayKey formats local date as YYYY-MM-DD", () => {
  assert.equal(todayKey(new Date(2026, 11, 2)), "2026-12-02");
  assert.equal(todayKey(new Date(2026, 0, 5)), "2026-01-05");
});

test("APK_BANNER_DISMISS_KEY is a stable storage key", () => {
  assert.equal(APK_BANNER_DISMISS_KEY, "kvideo-apk-banner-dismissed");
});
