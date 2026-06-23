# 🐍 Snake Game 2026

클래식 뱀 게임을 **React + TypeScript + HTML5 Canvas**로 구현한 포트폴리오 프로젝트입니다.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)
[![Tests](https://img.shields.io/badge/Tests-69%20passed-22c55e)](/)
[![Coverage](https://img.shields.io/badge/Coverage-99.55%25-22c55e)](/)

## 데모

> `npm run dev` 실행 후 http://localhost:5173 접속

## 조작 방법

| 키 | 동작 |
|---|---|
| `↑` / `W` | 위로 이동 |
| `↓` / `S` | 아래로 이동 |
| `←` / `A` | 왼쪽으로 이동 |
| `→` / `D` | 오른쪽으로 이동 |

## 주요 기능

- **기본 게임플레이** — 스네이크 이동, 먹이 생성, 충돌 감지, 점수 시스템
- **레벨 시스템** — 점수에 따라 5단계 속도 증가
- **하이스코어** — localStorage에 최고 점수 자동 저장

| 레벨 | 기준 점수 | 이동 속도 |
|---|---|---|
| 1 | 0점 | 100ms |
| 2 | 30점 | 90ms |
| 3 | 70점 | 80ms |
| 4 | 120점 | 70ms |
| 5 | 180점 | 60ms |

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 테스트 실행
npm test

# 프로덕션 빌드
npm run build
```

## 기술 스택

| 분류 | 기술 |
|---|---|
| 언어 | TypeScript 5 (strict mode) |
| 프레임워크 | React 18 |
| 빌드 도구 | Vite 5 |
| 렌더링 | HTML5 Canvas API |
| 테스트 | Vitest + React Testing Library |
| 스토리지 | localStorage (백엔드 없음) |

## 프로젝트 구조

```
src/
├── components/       # React 컴포넌트
│   ├── GameBoard.tsx       # Canvas 렌더링 메인 화면
│   ├── ScoreBoard.tsx      # 점수/레벨 표시
│   └── GameOverModal.tsx   # 게임 오버 화면
├── hooks/            # 커스텀 훅
│   ├── useGameLoop.ts      # setInterval 기반 게임 루프
│   ├── useKeyboard.ts      # 키보드 입력 처리
│   └── useGameState.ts     # 전체 게임 상태 관리
├── utils/            # 순수 함수 (TDD 적용)
│   ├── collision.ts        # 충돌 감지
│   ├── scoring.ts          # 점수/레벨 계산
│   ├── gameLogic.ts        # 이동/먹이 생성 로직
│   └── storage.ts          # localStorage 래퍼
├── types/            # TypeScript 타입 정의
└── constants/        # 게임 설정 상수
```

## 테스트

```bash
npm test              # 테스트 실행
npm run test:coverage # 커버리지 포함 실행
```

- 총 **69개 테스트** 통과
- 커버리지 **99.55%** (함수 100%)
