import type { Profile } from '@/lib/types';

// 내 페이지 내용은 이 파일만 수정하면 됩니다.
export const profileData: Profile = {
  name: '홍길동',
  bio: '웹 개발자 · 글 쓰는 프리랜서 🌱',
  avatar: '/avatar.svg',
  links: [
    { id: 'instagram', title: 'Instagram', url: 'https://instagram.com/', icon: '📸' },
    { id: 'youtube', title: 'YouTube 채널', url: 'https://youtube.com/', icon: '▶️' },
    { id: 'github', title: 'GitHub', url: 'https://github.com/', icon: '💻' },
    { id: 'blog', title: '기술 블로그', url: 'https://velog.io/', icon: '✍️' },
  ],
};
