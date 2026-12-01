import type { Metadata } from 'next';
import { getClickCounts } from '@/lib/clicks';
import { getProfile } from '@/lib/profile';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '클릭 통계 | 링크나무',
  robots: { index: false, follow: false },
};

export default async function StatsPage({ searchParams }: { searchParams: { token?: string } }) {
  const statsToken = process.env.STATS_TOKEN;
  if (statsToken && searchParams.token !== statsToken) {
    return (
      <main className="mx-auto max-w-xl px-4 pt-12 text-center">
        <p>통계를 보려면 올바른 token 이 필요해요.</p>
      </main>
    );
  }

  const { links } = getProfile();
  const counts = await getClickCounts(links.map((link) => link.id));
  const total = links.reduce((sum, link) => sum + counts[link.id], 0);
  const format = (n: number) => n.toLocaleString('ko-KR');

  return (
    <main className="mx-auto max-w-xl px-4 pb-8 pt-12">
      <h1 className="mb-4 text-xl font-bold">링크별 클릭 수</h1>
      <div className="overflow-hidden rounded-xl border border-leaf-200 bg-white dark:border-bark-700 dark:bg-bark-800">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-leaf-200 dark:border-bark-700">
              <th className="px-4 py-3 font-semibold">링크</th>
              <th className="px-4 py-3 text-right font-semibold">클릭</th>
            </tr>
          </thead>
          <tbody>
            {links.map((link) => (
              <tr key={link.id} className="border-b border-leaf-200 dark:border-bark-700">
                <td className="px-4 py-3">
                  {link.icon} {link.title}
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{format(counts[link.id])}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th className="px-4 py-3 font-semibold">합계</th>
              <th className="px-4 py-3 text-right font-semibold tabular-nums">{format(total)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="mt-10 text-center text-[13px]">
        <a href="/" className="text-leaf-600 underline dark:text-leaf-400">
          ← 프로필로
        </a>
      </p>
    </main>
  );
}
