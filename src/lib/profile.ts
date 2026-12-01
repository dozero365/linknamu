import { profileData } from '@/data/profile';
import type { LinkItem, Profile } from './types';

const ID_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;

function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}

/** 잘못된 링크(위험한 URL, 형식이 틀리거나 중복된 id)는 걸러낸 프로필 */
export function getProfile(): Profile {
  const seen = new Set<string>();
  const links: LinkItem[] = [];
  for (const link of profileData.links) {
    if (!ID_PATTERN.test(link.id) || seen.has(link.id) || !isHttpUrl(link.url)) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn(`[링크나무] 링크 "${link.id}" 를 건너뜁니다: id 형식·중복 또는 URL 을 확인하세요.`);
      }
      continue;
    }
    seen.add(link.id);
    links.push(link);
  }
  const avatar = profileData.avatar.startsWith('/') || isHttpUrl(profileData.avatar) ? profileData.avatar : '/avatar.svg';
  return { ...profileData, avatar, links };
}

export function findLink(id: string): LinkItem | undefined {
  return getProfile().links.find((link) => link.id === id);
}

export function hostnameOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}
