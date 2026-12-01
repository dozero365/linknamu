# 🌳 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스입니다.

- Next.js 14 (App Router) · TypeScript · Tailwind CSS
- MongoDB Atlas (클릭 수 저장) · Vercel (배포)

## 로컬 실행

```bash
npm install
cp .env.example .env.local   # MONGODB_URI 등을 채웁니다 (.env.local 은 커밋하지 않음)
npm run dev                  # http://localhost:3000
```

`MONGODB_URI` 를 비워 두면 개발 모드(`npm run dev`)에서만 클릭 수를 메모리에 임시 저장합니다.
프로덕션에서는 반드시 설정해야 합니다.

> `npm run build` 뒤에 `npm run dev` 를 실행할 때 오류가 나면 `.next` 폴더를 지우고 다시 실행하세요.

## 내 페이지 꾸미기

`src/data/profile.ts` 만 수정하면 됩니다.

- `avatar`: `public/` 에 사진을 넣고 `/파일명` 으로 쓰거나 `https://` 주소를 씁니다.
- `id`: 영문·숫자·`-`·`_` 로 된 고유값. 클릭 수가 이 값으로 저장되므로 바꾸면 집계가 새로 시작됩니다.
- `url`: `http://`·`https://` 주소만 표시됩니다.

## 구조

```
src/
  app/
    page.tsx            프로필 + 링크 카드 (정적 페이지)
    go/[id]/route.ts    클릭 수 +1 후 실제 링크로 302 이동
    stats/page.tsx      링크별 클릭 수 표
    robots.ts           검색 로봇이 /go/ 를 따라가지 않도록 차단
  components/           ProfileHeader · LinkCard · ThemeToggle
  data/profile.ts       프로필·링크 설정
  lib/                  mongodb 연결, 클릭 집계, 프로필 검증
```

### 클릭 수 집계

- 링크 카드는 `/go/<id>` 를 거쳐 이동하며 이때 MongoDB `clicks` 컬렉션의 `{ _id: <id>, count }` 가 1 오릅니다.
- `HEAD` 요청(링크 미리보기 봇)은 세지 않고, 미리 불러오기(prefetch)로 잘못 세지 않도록 카드에는 일반 `<a>` 를 씁니다.
- DB 저장에 실패해도 방문자는 원래 링크로 이동합니다(서버 로그에 오류 기록).

### 다크모드

오른쪽 위 버튼으로 전환하며 선택은 브라우저에 저장됩니다. 고른 적이 없으면 시스템 설정을 따릅니다.

## 통계 보기

`/stats` 에서 링크별 클릭 수를 볼 수 있습니다. `STATS_TOKEN` 을 설정하면 `/stats?token=<값>` 으로만 볼 수 있습니다.

## Vercel 배포

1. GitHub 에 올리고 Vercel 에서 저장소를 Import 합니다.
2. Project Settings → Environment Variables 에 `MONGODB_URI`, `MONGODB_DB`(선택), `STATS_TOKEN`(선택) 을 추가합니다.
3. MongoDB Atlas → Network Access 에서 Vercel 이 접속할 수 있도록 허용합니다
   (Vercel 은 고정 IP 가 없어 보통 `0.0.0.0/0` 을 허용하고, DB 사용자 비밀번호를 강하게 설정합니다).
4. (선택) 커스텀 도메인을 쓰면 `NEXT_PUBLIC_SITE_URL` 을 설정해 SNS 미리보기 이미지 주소를 맞춥니다.
