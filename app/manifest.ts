import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'KVideo 影视聚合',
    short_name: 'KVideo',
    description:
      '多源影视聚合平台，64 个视频源一键切换，电影、电视剧、综艺、动漫搜索与在线播放。',
    start_url: '/',
    display: 'standalone',
    lang: 'zh-CN',
    icons: [
      {
        src: '/icon.png',
        sizes: '1024x1024',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
