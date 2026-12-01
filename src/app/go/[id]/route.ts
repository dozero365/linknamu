import { NextResponse } from 'next/server';
import { incrementClick } from '@/lib/clicks';
import { findLink } from '@/lib/profile';

export const dynamic = 'force-dynamic';

type Params = { params: { id: string } };

function notFound() {
  return new NextResponse('링크를 찾을 수 없어요.', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

function redirectTo(url: string) {
  return NextResponse.redirect(url, { status: 302, headers: { 'Cache-Control': 'no-store' } });
}

// 링크 클릭: 클릭 수를 1 올리고 실제 주소로 이동합니다.
export async function GET(_request: Request, { params }: Params) {
  const link = findLink(params.id);
  if (!link) return notFound();

  try {
    await incrementClick(link.id);
  } catch (error) {
    // 집계에 실패해도 방문자는 원래 링크로 보내야 합니다.
    console.error('[링크나무] 클릭 수 저장 실패:', error);
  }
  return redirectTo(link.url);
}

// HEAD 요청(링크 미리보기 봇 등)은 집계하지 않습니다.
export function HEAD(_request: Request, { params }: Params) {
  const link = findLink(params.id);
  return link ? redirectTo(link.url) : notFound();
}
