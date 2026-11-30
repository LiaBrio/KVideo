export const PAN_SITE_URL = (process.env.NEXT_PUBLIC_PAN_URL || 'https://pan.chainseek.top').replace(/\/$/, '');

export function panSearchUrl(title: string): string {
    return `${PAN_SITE_URL}/?q=${encodeURIComponent(title)}`;
}
