import {ImageResponse} from 'next/og';
import en from '../../../locales/en/common.json';

// Build-time Open Graph images: one PNG per page, served as /og/<page>.png.
export const dynamic = 'force-static';

const pages = ['home', 'timeline', 'projects'];

export function generateStaticParams() {
    return pages.map((page) => ({page: `${page}.png`}));
}

export async function GET(_req: Request, {params}: { params: Promise<{ page: string }> }) {
    const {page} = await params;
    const meta = (en.meta as Record<string, { title: string; description: string }>)[page.replace(/\.png$/, '')];
    if (!meta) {
        return new Response('Not found', {status: 404});
    }

    return new ImageResponse(
        (
            <div style={{
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                width: '100%', height: '100%', padding: 72, background: '#0f172a', color: '#ffffff',
            }}>
                <div style={{display: 'flex', fontSize: 32, color: '#3b82f6'}}>Joeri Abbo</div>
                <div style={{display: 'flex', fontSize: 68, fontWeight: 700, lineHeight: 1.15}}>{meta.title}</div>
                <div style={{display: 'flex', fontSize: 32, lineHeight: 1.4, color: '#cbd5e1'}}>{meta.description}</div>
            </div>
        ),
        {width: 1200, height: 630},
    );
}
