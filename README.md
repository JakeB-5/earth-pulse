# Earth Pulse

실시간 지구 관측 대시보드 - NASA, USGS, ISS 등 공개 API 데이터를 한눈에 보여주는 웹 애플리케이션

## 주요 기능

- **오늘의 천문 사진 (APOD)** — NASA가 매일 선정하는 우주 이미지와 해설
- **실시간 지진 모니터** — USGS 데이터 기반 최근 24시간 M2.5+ 지진 목록 (5분마다 갱신)
- **ISS 위치 추적** — 국제우주정거장의 실시간 좌표 (10초마다 갱신)
- **지구 전체 이미지 (EPIC)** — DSCOVR 위성이 촬영한 최신 지구 사진

## 기술 스택

- **프레임워크**: Next.js 16 (App Router, Turbopack)
- **언어**: TypeScript 5.9
- **스타일링**: Tailwind CSS 4
- **데이터 페칭**: TanStack React Query 5
- **아이콘**: Lucide React
- **패키지 매니저**: pnpm

## 시작하기

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev

# 프로덕션 빌드
pnpm build && pnpm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속하세요.

## 환경 변수

`.env.local` 파일을 프로젝트 루트에 생성:

```env
NASA_API_KEY=DEMO_KEY
```

> `DEMO_KEY`로도 작동하지만, 높은 트래픽 시 제한될 수 있습니다.
> [api.nasa.gov](https://api.nasa.gov)에서 무료 API 키를 발급받는 것을 권장합니다.

## API 데이터 소스

| API | 제공자 | 갱신 주기 | 캐시 |
|-----|--------|-----------|------|
| [Astronomy Picture of the Day](https://api.nasa.gov/) | NASA | 매일 | 1시간 |
| [Earthquake Feed](https://earthquake.usgs.gov/earthquakes/feed/) | USGS | 매분 | 5분 |
| [ISS Current Location](https://api.open-notify.org/) | Open Notify | 실시간 | 없음 |
| [EPIC Earth Imagery](https://epic.gsfc.nasa.gov/) | NASA DSCOVR | ~2시간 | 2시간 |

## 프로젝트 구조

```
src/
├── app/
│   ├── api/          # API 프록시 라우트 (apod, earthquakes, iss, epic)
│   ├── globals.css   # 글로벌 스타일 (다크 테마)
│   ├── layout.tsx    # 루트 레이아웃
│   ├── page.tsx      # 메인 대시보드 페이지
│   └── providers.tsx # React Query 프로바이더
├── components/       # UI 컴포넌트
│   ├── ApodHero.tsx       # APOD 히어로 섹션
│   ├── EarthquakeList.tsx # 지진 목록
│   ├── EpicViewer.tsx     # 지구 이미지 뷰어
│   └── IssTracker.tsx     # ISS 위치 추적기
└── lib/
    └── types.ts      # TypeScript 타입 정의
```

## 라이선스

MIT
