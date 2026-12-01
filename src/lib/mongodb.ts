import 'server-only';
import { MongoClient } from 'mongodb';

// 개발 중 핫 리로드와 서버리스 재사용 시 연결이 계속 늘지 않도록 전역에 캐시합니다.
const globalForMongo = globalThis as unknown as { _linknamuMongo?: Promise<MongoClient> };

export function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI 환경 변수가 설정되지 않았습니다.');

  if (!globalForMongo._linknamuMongo) {
    const promise = new MongoClient(uri, { maxPoolSize: 10, serverSelectionTimeoutMS: 5000 }).connect();
    // 연결에 실패하면 캐시를 비워 다음 요청에서 다시 시도합니다.
    promise.catch(() => {
      if (globalForMongo._linknamuMongo === promise) globalForMongo._linknamuMongo = undefined;
    });
    globalForMongo._linknamuMongo = promise;
  }
  return globalForMongo._linknamuMongo;
}

export async function getDb() {
  const client = await getMongoClient();
  return client.db(process.env.MONGODB_DB || 'linknamu');
}
