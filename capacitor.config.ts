import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kvideo.app',
  appName: 'KVideo',
  webDir: 'apk-webdir', // WebView 壳兜底页；正常直接加载 server.url
  server: {
    androidScheme: 'https',
    // APK 作为 WebView 壳直接加载线上站，功能与网页版一致
    url: 'https://tv.chainseek.top',
    cleartext: false
  }
};

export default config;
