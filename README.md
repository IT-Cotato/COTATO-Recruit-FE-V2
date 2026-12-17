# 코테이토 리쿠르팅 프론트엔드

Next.js App Router, TypeScript, Tailwind CSS를 사용하는 코테이토 모집 페이지입니다.

## 로컬 실행

Node.js 22.13 이상(22.x)과 npm을 사용합니다. nvm을 사용한다면 레포에서 `nvm install`과 `nvm use`로 Node.js 버전을 맞출 수 있습니다.

```bash
npm ci
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)에 접속합니다. 첫 화면은 `/home`입니다.

## 검증 명령

| 명령                   | 용도                                        |
| ---------------------- | ------------------------------------------- |
| `npm run lint`         | ESLint 검사                                 |
| `npm run format`       | Prettier로 코드 포맷 정리                   |
| `npm run format:check` | Prettier 포맷 검사                          |
| `npm run typecheck`    | Next.js 라우트 타입 생성 및 TypeScript 검사 |
| `npm run build`        | 프로덕션 빌드                               |

화면과 라우트는 `app/`에 추가합니다. `app/layout.tsx`는 공통 레이아웃, `app/globals.css`는 Tailwind와 전역 스타일을 관리합니다.
