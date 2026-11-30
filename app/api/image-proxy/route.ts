import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

// Douban image CDN rejects hotlinks: no Referer => 418, foreign Referer => 403.
// Proxying server-side with a douban Referer is the only reliable way to load posters.
const ALLOWED_HOST = /^img\d+\.doubanio\.com$/;

export async function GET(request: NextRequest) {
    const url = request.nextUrl.searchParams.get('url');

    if (!url) {
        return new NextResponse('Missing URL parameter', { status: 400 });
    }

    let target: URL;
    try {
        target = new URL(url);
    } catch {
        return new NextResponse('Invalid URL', { status: 400 });
    }

    if (target.protocol !== 'https:' || !ALLOWED_HOST.test(target.hostname)) {
        return new NextResponse('Forbidden host', { status: 403 });
    }

    try {
        const response = await fetch(target.toString(), {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                'Referer': 'https://movie.douban.com/',
                'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
            },
        });

        if (!response.ok || !response.body) {
            return new NextResponse(`Upstream error: ${response.status}`, { status: 502 });
        }

        return new NextResponse(response.body, {
            headers: {
                'Content-Type': response.headers.get('Content-Type') || 'image/jpeg',
                'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
            },
        });
    } catch (error) {
        console.error('Image proxy error:', error);
        return new NextResponse('Proxy request failed', { status: 502 });
    }
}
