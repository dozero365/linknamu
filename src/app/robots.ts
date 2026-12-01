import type { MetadataRoute } from 'next';

// 검색 로봇이 /go/ 를 따라가며 클릭 수를 부풀리지 않도록 막습니다.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/go/', '/stats'] } };
}
