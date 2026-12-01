import type { Metadata, Viewport } from 'next';
import { getProfile } from '@/lib/profile';
import './globals.css';

const profile = getProfile();

function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL('http://localhost:3000');
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
  openGraph: {
    title: profile.name,
    description: profile.bio,
    images: [profile.avatar],
    type: 'profile',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f8f2' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1712' },
  ],
};

// 첫 화면이 그려지기 전에 테마를 적용해서 깜빡임을 막습니다.
// 저장된 선택이 없으면 시스템 설정을 따릅니다.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
