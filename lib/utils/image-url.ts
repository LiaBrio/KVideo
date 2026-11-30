const DOUBAN_IMAGE_HOST = /^img\d+\.doubanio\.com$/;

/**
 * Douban CDN blocks hotlinked images (418/403). Route douban posters through
 * the server-side proxy which adds a valid Referer.
 */
export function proxyImageUrl(url: string): string {
    try {
        const parsed = new URL(url);
        if (parsed.protocol === 'https:' && DOUBAN_IMAGE_HOST.test(parsed.hostname)) {
            return `/api/image-proxy?url=${encodeURIComponent(url)}`;
        }
    } catch {
        // not a valid absolute URL, leave as-is
    }
    return url;
}
