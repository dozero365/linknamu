import type { Profile } from '@/lib/types';

// 내 페이지 내용은 이 파일만 수정하면 됩니다.
export const profileData: Profile = {
  name: '하다영',
  bio: '초등교사/ 요즘에는 AI에 관심이 많아요.',
  avatar: '/avatar.svg',
  links: [
    { id: 'instagram', title: 'Instagram', url: 'https://instagram.com/', icon: '📸' },
    { id: 'youtube', title: 'YouTube 채널', url: 'https://youtube.com/', icon: '▶️' },
    { id: 'github', title: 'GitHub', url: 'https://github.com/', icon: '💻' },
    { id: 'blog', title: '기술 블로그', url: 'https://velog.io/', icon: '✍️' },
  ],
};
