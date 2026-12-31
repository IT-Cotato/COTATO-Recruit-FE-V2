# 코테이토 리쿠르팅 프론트엔드

Next.js App Router, TypeScript, Tailwind CSS를 사용하는 코테이토 모집 페이지입니다.

## 로컬 실행

Node.js 22.13 이상(22.x)과 npm을 사용합니다. nvm을 사용한다면 레포에서 `nvm install`과 `nvm use`로 Node.js 버전을 맞출 수 있습니다.

```bash
npm ci
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)에 접속합니다. 첫 화면은 `/`입니다.

## Google 로그인 로컬 실행

로컬 로그인도 운영 API와 회원 DB를 사용합니다. 테스트용 Google 계정과 별도 브라우저 프로필을 사용하세요. 같은 프로필에서는 운영과 로컬 프론트가 API 인증 쿠키를 공유합니다.

1. `/etc/hosts`에 `127.0.0.1 local-recruit.cotato.kr`을 추가합니다.
2. `mkcert` 설치 후 `mkcert -install`을 실행합니다. 프로젝트 루트에서 인증서를 생성합니다.

   ```bash
   mkdir -p certs
   mkcert -key-file certs/local-key.pem -cert-file certs/local.pem local-recruit.cotato.kr
   ```

3. `npm run dev:https`를 실행하고 [로컬 HTTPS 로그인 페이지](https://local-recruit.cotato.kr:3000/login)를 엽니다.

운영 빌드에는 `NEXT_PUBLIC_RECRUIT_AUTH_CLIENT=web`을 설정합니다. Google OAuth 자격 증명과 콜백은 백엔드에서 관리합니다.

## 검증 명령

| 명령                   | 용도                                        |
| ---------------------- | ------------------------------------------- |
| `npm run lint`         | ESLint 검사                                 |
| `npm run format`       | Prettier로 코드 포맷 정리                   |
| `npm run format:check` | Prettier 포맷 검사                          |
| `npm run typecheck`    | Next.js 라우트 타입 생성 및 TypeScript 검사 |
| `npm run build`        | 프로덕션 빌드                               |

화면과 라우트는 `app/`에 추가합니다. `app/layout.tsx`는 공통 레이아웃, `app/globals.css`는 Tailwind와 전역 스타일을 관리합니다.
