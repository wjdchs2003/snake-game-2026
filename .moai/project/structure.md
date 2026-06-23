# 프로젝트 구조 가이드

## 추천 디렉토리 구조

Snake Game 2026 프로젝트는 React + TypeScript + Vite 환경에 최적화된 다음 구조를 따릅니다.

```
snake-game-2026/
├── src/
│   ├── components/           # 리액트 컴포넌트 (재사용 가능한 UI 요소)
│   ├── hooks/                # 커스텀 React 훅 (재사용 가능한 로직)
│   ├── utils/                # 유틸리티 함수 (게임 로직 헬퍼)
│   ├── types/                # TypeScript 타입/인터페이스 정의
│   ├── constants/            # 상수 정의 (게임 설정값)
│   ├── App.tsx               # 메인 애플리케이션 컴포넌트
│   ├── main.tsx              # 엔트리포인트
│   └── index.css             # 글로벌 스타일
├── public/                   # 정적 자산 (아이콘, 폰트 등)
├── dist/                     # 빌드 출력 디렉토리 (자동 생성)
├── node_modules/             # 의존성 패키지 (자동 생성)
├── index.html                # HTML 템플릿
├── package.json              # 프로젝트 설정 및 의존성
├── tsconfig.json             # TypeScript 설정
├── vite.config.ts            # Vite 빌드 설정
└── README.md                 # 프로젝트 설명서
```

---

## 디렉토리별 상세 설명

### `src/components/` - 리액트 컴포넌트

**목적**: 게임의 UI를 구성하는 재사용 가능한 컴포넌트 모음

**주요 컴포넌트**:

1. **GameBoard.tsx**
   - 역할: 게임 메인 화면 렌더링, Canvas 요소 관리
   - 책임: 게임 상태 표시, 게임 루프 관리
   - 구성: Canvas 요소, 게임 상태 업데이트

2. **Snake.tsx**
   - 역할: 뱀의 현재 상태를 Canvas에 그리기
   - 책임: 뱀의 위치와 길이에 따른 시각화
   - 구성: 뱀 몸통 렌더링, 색상 관리

3. **Food.tsx**
   - 역할: 먹이의 위치를 Canvas에 그리기
   - 책임: 먹이의 시각적 표현
   - 구성: 먹이 렌더링, 애니메이션 효과

4. **ScoreBoard.tsx**
   - 역할: 게임 정보 표시
   - 책임: 현재 점수, 하이스코어, 레벨, 상태 표시
   - 구성: 점수 정보 UI, 레벨 표시기

5. **GameOverModal.tsx**
   - 역할: 게임 종료 화면
   - 책임: 최종 점수 표시, 새 게임 시작 버튼
   - 구성: 모달 창, 버튼, 점수 정보

**명명 규칙**: PascalCase (예: GameBoard.tsx)

**파일 구성**: 각 컴포넌트당 1개의 .tsx 파일

---

### `src/hooks/` - 커스텀 React 훅

**목적**: 게임 로직을 재사용 가능한 훅으로 추상화

**주요 훅**:

1. **useGameLoop.ts**
   - 목적: 게임 루프 관리
   - 역할: 지정된 간격으로 게임 상태 업데이트 트리거
   - 출력: 게임 업데이트 함수, 게임 실행 상태
   - 사용: setInterval 기반 타이밍 관리

2. **useKeyboard.ts**
   - 목적: 키보드 입력 처리
   - 역할: 방향키(또는 WASD) 입력 감지 및 상태 관리
   - 출력: 현재 눌린 키의 상태
   - 사용: keydown/keyup 이벤트 리스너 관리

3. **useGameState.ts** (선택적)
   - 목적: 게임 전체 상태 관리
   - 역할: 뱀 위치, 먹이 위치, 점수 등 통합 관리
   - 출력: 게임 상태와 상태 업데이트 함수
   - 사용: 복잡한 상태 로직 분리

**명명 규칙**: camelCase (예: useGameLoop.ts)

**파일 구성**: 각 훅당 1개의 .ts 파일

---

### `src/utils/` - 유틸리티 함수

**목적**: 게임 로직 구현을 돕는 순수 함수들

**주요 유틸리티**:

1. **collision.ts**
   - 함수: `checkWallCollision()`, `checkSelfCollision()`, `checkFoodCollision()`
   - 역할: 뱀과 벽/자신/먹이의 충돌 감지
   - 입력: 뱀 위치, 게임 경계, 먹이 위치
   - 출력: boolean (충돌 여부)

2. **scoring.ts**
   - 함수: `calculateScore()`, `updateHighScore()`, `getLevelFromScore()`
   - 역할: 점수 계산, 레벨 판정, 하이스코어 관리
   - 입력: 현재 점수, 획득 점수
   - 출력: 새로운 점수, 현재 레벨

3. **gameLogic.ts**
   - 함수: `moveSnake()`, `generateFood()`, `getNextLevel()`
   - 역할: 뱀 이동 로직, 먹이 생성, 난이도 조절
   - 입력: 현재 상태, 방향 입력
   - 출력: 새로운 게임 상태

4. **constants.ts** (constants 디렉토리와 일부 중복 가능)
   - 상수: 게임 속도, 크기, 색상값
   - 역할: 마직 넘버(magic number) 제거

**명명 규칙**: camelCase (예: collision.ts)

**파일 구성**: 기능별로 통합 (예: collision 관련 함수들은 collision.ts에)

---

### `src/types/` - TypeScript 타입 정의

**목적**: 게임 전체에서 사용되는 타입 정의 모음

**주요 타입 파일**:

1. **game.ts**
   - 정의: `Position`, `Snake`, `Food`, `GameState`
   - 구조:
     ```typescript
     interface Position {
       x: number;
       y: number;
     }
     
     interface Snake {
       body: Position[];
       direction: Direction;
     }
     
     interface GameState {
       snake: Snake;
       food: Food;
       score: number;
       level: number;
       isGameOver: boolean;
     }
     ```

2. **input.ts**
   - 정의: `Direction`, `KeyState`, `InputEvent`
   - 역할: 입력 관련 타입 정의

3. **events.ts**
   - 정의: 게임 이벤트 타입
   - 역할: 게임 상태 변화 이벤트 정의

**명명 규칙**: 파일은 camelCase, 타입/인터페이스는 PascalCase

**파일 구성**: 도메인별로 분리 (game, input, events 등)

---

### `src/constants/` - 상수 정의

**목적**: 게임 설정값과 마직 넘버 중앙 관리

**주요 상수 파일**:

1. **game.ts**
   - 값: 격자 크기, 게임 속도, 초기 뱀 길이
   ```typescript
   export const GRID_SIZE = 20;
   export const CANVAS_WIDTH = 400;
   export const CANVAS_HEIGHT = 400;
   export const INITIAL_SPEED = 100; // ms
   ```

2. **colors.ts**
   - 값: RGB 색상값, 테마 색상
   ```typescript
   export const SNAKE_COLOR = '#00ff00';
   export const FOOD_COLOR = '#ff0000';
   export const BACKGROUND_COLOR = '#000000';
   ```

3. **levels.ts**
   - 값: 레벨별 속도, 난이도 설정
   ```typescript
   export const LEVEL_SPEEDS = [100, 90, 80, 70, 60];
   export const LEVEL_THRESHOLDS = [0, 30, 70, 120, 180];
   ```

**명명 규칙**: UPPER_SNAKE_CASE (상수는 대문자)

**파일 구성**: 카테고리별로 분리 (game, colors, levels 등)

---

### `src/App.tsx` - 메인 애플리케이션

**목적**: 전체 게임 애플리케이션의 진입점

**책임**:
- 최상위 컴포넌트 렌더링
- 전역 상태 관리
- 주요 게임 컴포넌트 조합

**구성**:
```typescript
function App() {
  return (
    <div className="app">
      <ScoreBoard />
      <GameBoard />
    </div>
  );
}
```

---

### `src/main.tsx` - 엔트리포인트

**목적**: React 애플리케이션 부트스트랩

**역할**: React DOM 렌더링, HTML 요소 마운트

---

### `public/` - 정적 자산

**목적**: 번들링되지 않는 정적 파일

**포함 항목**:
- favicon.ico (탭 아이콘)
- manifest.json (PWA 설정, 선택적)
- 게임 아이콘이나 로고

**특징**: 빌드 시 dist/ 폴더에 복사됨

---

### `index.html` - HTML 템플릿

**목적**: 웹페이지의 기본 HTML 구조

**구성**:
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Snake Game 2026</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```

---

## 파일 명명 규칙

| 대상 | 규칙 | 예시 |
|------|------|------|
| 컴포넌트 | PascalCase.tsx | GameBoard.tsx |
| 훅 | camelCase.ts | useGameLoop.ts |
| 유틸리티 | camelCase.ts | collision.ts |
| 타입 파일 | camelCase.ts | game.ts |
| 타입명 | PascalCase | `interface Position` |
| 상수 | UPPER_SNAKE_CASE | `GRID_SIZE` |
| 함수/변수 | camelCase | `moveSnake()` |

---

## 임포트 경로 구조

**상대 경로 예시**:
```typescript
// components에서
import { useGameState } from '../hooks/useGameState';
import { checkCollision } from '../utils/collision';
import { GameState } from '../types/game';
import { GRID_SIZE } from '../constants/game';

// hooks에서
import { Position } from '../types/game';
import { INITIAL_SPEED } from '../constants/game';
```

---

## 초기 설정 단계

1. **프로젝트 생성**
   ```bash
   npm create vite@latest snake-game-2026 -- --template react-ts
   ```

2. **의존성 설치**
   ```bash
   cd snake-game-2026
   npm install
   ```

3. **디렉토리 생성**
   ```bash
   mkdir -p src/{components,hooks,utils,types,constants}
   ```

4. **기본 파일 구조 확인**
   - index.html 확인
   - src/main.tsx 확인
   - src/App.tsx 생성

5. **개발 서버 실행**
   ```bash
   npm run dev
   ```

---

## 주요 특징

- **모듈화**: 각 기능이 명확한 책임을 가진 파일로 분리
- **재사용성**: 커스텀 훅과 유틸리티로 로직 재사용
- **타입 안정성**: TypeScript로 전체 애플리케이션 타입 체크
- **확장성**: 새로운 기능 추가 시 구조를 따르면 자연스러운 통합
- **가독성**: 명확한 명명 규칙으로 파일 목적 직관적 파악

---

## 점진적 개발 가이드

### 단계 1: 기본 구조
1. `src/types/game.ts` - 타입 정의
2. `src/constants/` - 게임 설정값

### 단계 2: 핵심 로직
1. `src/utils/` - 게임 로직 함수
2. `src/hooks/useGameLoop.ts` - 게임 루프

### 단계 3: UI 컴포넌트
1. `src/components/GameBoard.tsx` - 메인 게임 화면
2. `src/components/ScoreBoard.tsx` - 점수 정보

### 단계 4: 입력 처리
1. `src/hooks/useKeyboard.ts` - 키보드 입력
2. 컴포넌트에 통합

### 단계 5: 완성
1. `src/App.tsx` - 전체 구성
2. 스타일링 및 최적화
