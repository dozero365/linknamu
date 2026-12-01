import 'server-only';
import { getDb } from './mongodb';

interface ClickDoc {
  _id: string; // 링크 id
  count: number;
  updatedAt: Date;
}

// MONGODB_URI 없이 로컬 개발할 때만 쓰는 임시 메모리 저장소 (서버를 끄면 사라짐)
const globalForMemory = globalThis as unknown as { _linknamuClicks?: Map<string, number>; _linknamuWarned?: boolean };

function memoryStore(): Map<string, number> | null {
  if (process.env.MONGODB_URI) return null;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('MONGODB_URI 환경 변수가 설정되지 않았습니다. 클릭 수를 저장할 수 없습니다.');
  }
  if (!globalForMemory._linknamuWarned) {
    console.warn('[링크나무] MONGODB_URI 가 없어 클릭 수를 메모리에 임시 저장합니다 (개발 모드 전용).');
    globalForMemory._linknamuWarned = true;
  }
  return (globalForMemory._linknamuClicks ??= new Map());
}

async function collection() {
  return (await getDb()).collection<ClickDoc>('clicks');
}

export async function incrementClick(linkId: string): Promise<void> {
  const memory = memoryStore();
  if (memory) {
    memory.set(linkId, (memory.get(linkId) ?? 0) + 1);
    return;
  }
  await (await collection()).updateOne(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
    { upsert: true },
  );
}

export async function getClickCounts(linkIds: string[]): Promise<Record<string, number>> {
  const counts: Record<string, number> = Object.fromEntries(linkIds.map((id) => [id, 0]));
  const memory = memoryStore();
  if (memory) {
    for (const id of linkIds) counts[id] = memory.get(id) ?? 0;
    return counts;
  }
  const docs = await (await collection()).find({ _id: { $in: linkIds } }).toArray();
  for (const doc of docs) counts[doc._id] = doc.count;
  return counts;
}
