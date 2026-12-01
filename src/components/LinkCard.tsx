import { hostnameOf } from '@/lib/profile';
import type { LinkItem } from '@/lib/types';

export function LinkCard({ link }: { link: LinkItem }) {
  return (
    // next/link 는 링크를 미리 불러오면서(prefetch) 클릭 수가 잘못 올라갈 수 있어 일반 <a> 를 씁니다.
    <a
      href={`/go/${encodeURIComponent(link.id)}`}
      rel="noopener"
      className="flex min-h-16 items-center gap-3 rounded-2xl border border-leaf-200 bg-white px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-leaf-600 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-leaf-600 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-bark-700 dark:bg-bark-800 dark:shadow-none dark:hover:border-leaf-400 dark:focus-visible:outline-leaf-400"
    >
      {link.icon && (
        <span className="w-8 shrink-0 text-center text-2xl" aria-hidden="true">
          {link.icon}
        </span>
      )}
      <span className="min-w-0">
        <span className="block break-words font-semibold">{link.title}</span>
        <span className="block text-[13px] text-[#5c6f62] dark:text-[#9db3a3]">{hostnameOf(link.url)}</span>
      </span>
    </a>
  );
}
