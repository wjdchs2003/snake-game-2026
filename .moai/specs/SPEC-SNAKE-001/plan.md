---
id: SPEC-SNAKE-001
document: plan
version: 1.0.0
created: 2026-06-23
updated: 2026-06-23
---

# SPEC-SNAKE-001 구현 계획 (Implementation Plan)

## 기술적 접근 방식

### 핵심 설계 원칙

1. **순수 함수 분리**: 게임 로직(충돌, 점수, 방향 계산)을 순수 함수로 분리하여 사이드 이펙트 없이 단위 테스트 가능하게 한다.
2. **커스텀 훅 계층**: React 컴포넌트는 렌더링만 담당하고, 게임 로직은 커스텀 훅에 위임한다.
3. **불변 상태 갱신**: 스네이크 배열 등 게임 상태를 불변(immutable) 방식으로 갱신하여 예측 가능성을 확보한다.
4. **Canvas 직접 렌더링**: React 가상 DOM 대신 Canvas 2D Context를 직접 제어하여 60 FPS 렌더링을 보장한다.

### 게임 루프 전략

- `setInterval` 기반 게임 루프를 `useGameLoop` 훅에서 관리한다.
- 레벨 변경 시 기존 interval을 클리어하고 새 속도로 재등록한다.
- React의 `useEffect` cleanup을 통해 컴포넌트 언마운트 시 메모리 누수를 방지한다.

### Canvas 렌더링 전략

- `useRef`로 Canvas DOM 참조를 유지한다.
- 매 프레임마다 전체 Canvas를 클리어(`clearRect`)하고 그리드, 먹이, 스네이크 순으로 그린다.
- Canvas 렌더링은 `useEffect` 또는 `requestAnimationFrame`과 분리하여 게임 로직 업데이트와 독립적으로 동작한다.

---

## 마일스톤 (Milestones)

### M1 — 타입 및 상수 정의 (Priority: High)

**목표**: 전체 코드베이스에서 공유될 타입과 상수를 먼저 확정한다.

**작업 항목**:
- [ ] `src/types/game.ts`: `Position`, `Direction`, `GameStatus`, `GameState` 인터페이스 정의
- [ ] `src/types/input.ts`: 키보드 입력 관련 타입 정의
- [ ] `src/constants/game.ts`: `GRID_SIZE`, `CANVAS_SIZE`, `CELL_SIZE`, `SCORE_PER_FOOD` 상수 정의
- [ ] `src/constants/levels.ts`: `LEVEL_THRESHOLDS`, `LEVEL_SPEEDS` 배열 정의
- [ ] `src/constants/colors.ts`: Canvas 색상 상수 정의

**완료 기준**: TypeScript strict 모드에서 타입 오류 없음

---

### M2 — 유틸리티 함수 (Priority: High)

**목표**: 단위 테스트 가능한 순수 함수로 게임 핵심 로직을 구현한다.

**작업 항목**:
- [ ] `src/utils/collision.ts`
  - `isWallCollision(position: Position, gridSize: number): boolean`
  - `isSelfCollision(head: Position, body: Position[]): boolean`
- [ ] `src/utils/scoring.ts`
  - `calculateScore(currentScore: number, foodEaten: number): number`
  - `getLevelByScore(score: number): number`
  - `getSpeedByLevel(level: number): number`
- [ ] `src/utils/gameLogic.ts`
  - `getNextHeadPosition(head: Position, direction: Direction): Position`
  - `generateFood(snake: Position[], gridSize: number): Position`
  - `isOppositeDirection(current: Direction, next: Direction): boolean`

**완료 기준**: 각 함수에 대한 단위 테스트 작성 및 통과

---

### M3 — 커스텀 훅 (Priority: High)

**목표**: React 컴포넌트와 게임 로직 사이의 인터페이스 계층을 구현한다.

**작업 항목**:
- [ ] `src/hooks/useKeyboard.ts`
  - `keydown` 이벤트 리스너 등록/해제
  - 방향키 및 WASD 매핑
  - 반대 방향 입력 필터링
- [ ] `src/hooks/useGameLoop.ts`
  - `setInterval` 기반 루프
  - 속도(ms) 동적 변경 지원
  - cleanup 처리
- [ ] `src/hooks/useGameState.ts`
  - 전체 게임 상태(`snake`, `food`, `score`, `level`, `status`, `highScore`) 통합 관리
  - `M2` 유틸리티 함수 활용
  - localStorage 하이스코어 연동

**완료 기준**: `useGameState` 훅 통합 테스트 통과

---

### M4 — 컴포넌트 구현 (Priority: High)

**목표**: Canvas 렌더링 및 UI 컴포넌트를 구현하여 플레이 가능한 게임을 완성한다.

**작업 항목**:
- [ ] `src/components/GameBoard.tsx`
  - Canvas ref 관리
  - 그리드, 스네이크, 먹이 Canvas 렌더링
  - 게임 상태 변경 시 재렌더링
- [ ] `src/components/ScoreBoard.tsx`
  - 현재 점수, 레벨, 하이스코어 표시
  - 실시간 갱신
- [ ] `src/components/GameOverModal.tsx`
  - 최종 점수 및 하이스코어 표시
  - "다시 시작" 버튼 핸들러
- [ ] `src/App.tsx`
  - `useGameState`, `useKeyboard`, `useGameLoop` 통합
  - 컴포넌트 레이아웃 구성

**완료 기준**: 브라우저에서 완전한 게임 플레이 가능 확인

---

## 기술 위험 및 완화 방안 (Risks & Mitigations)

| 위험 | 영향도 | 완화 방안 |
|------|-------|----------|
| `setInterval` 기반 게임 루프의 타이밍 드리프트 | 중간 | 속도 변경 시 반드시 기존 interval을 클리어 후 재등록; 필요 시 `requestAnimationFrame` + timestamp 기반으로 전환 |
| Canvas 렌더링과 게임 상태 동기화 불일치 | 높음 | Canvas 렌더링을 게임 상태 갱신 이후 동일 `useEffect` 의존성 내에서 실행 |
| React strict mode의 `useEffect` 이중 실행 | 중간 | cleanup 함수를 명확히 구현하여 interval 중복 등록 방지 |
| localStorage 접근 예외 (개인정보 보호 모드) | 낮음 | try-catch로 localStorage 접근을 감싸고 실패 시 인메모리 기본값 사용 |
| TypeScript strict 모드에서의 null 처리 | 낮음 | Canvas ref의 null 체크를 명시적으로 처리 |

---

## 의존성 순서

```
M1 (타입/상수)
    └─► M2 (유틸리티 함수)
            └─► M3 (커스텀 훅)
                    └─► M4 (컴포넌트)
```

M1은 나머지 모든 단계의 전제 조건이다. M2~M4는 각각 이전 단계 완료 후 진행한다.
