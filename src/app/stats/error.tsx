'use client';

export default function StatsError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl px-4 pt-12 text-center">
      <h1 className="mb-2 text-xl font-bold">통계를 불러오지 못했어요</h1>
      <p className="text-[#5c6f62] dark:text-[#9db3a3]">
        데이터베이스 연결을 확인해 주세요. (MONGODB_URI 환경 변수, Atlas 네트워크 접근 허용 목록)
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full border border-leaf-600 px-4 py-2 font-semibold text-leaf-600 dark:border-leaf-400 dark:text-leaf-400"
      >
        다시 시도
      </button>
    </main>
  );
}
