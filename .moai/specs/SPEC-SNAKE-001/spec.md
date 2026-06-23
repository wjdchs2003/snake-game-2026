---
id: SPEC-SNAKE-001
version: 1.0.0
status: Draft
created: 2026-06-23
updated: 2026-06-23
author: wjdchs2003
priority: High
issue_number: ~
---

## HISTORY

| 버전  | 날짜       | 작성자       | 변경 내용                   |
|-------|------------|-------------|---------------------------|
| 1.0.0 | 2026-06-23 | wjdchs2003  | 최초 작성 — 핵심 게임플레이, 레벨 시스템, 하이스코어 요구사항 정의 |

---

# SPEC-SNAKE-001: 스네이크 게임 핵심 구현

## 1. 개요 (Overview)

### 목적

스네이크 게임(Snake Game 2026)은 브라우저 기반의 클래식 스네이크 게임을 React 18과 HTML5 Canvas API로 구현하는 포트폴리오/학습 프로젝트이다. 이 SPEC은 게임의 핵심 동작, 레벨 시스템, 점수 기록 기능을 정의하여 일관성 있고 테스트 가능한 구현을 보장한다.

### 배경

기존 스네이크 게임 예제들은 순수 JavaScript로 작성되어 있어 React + TypeScript 생태계에서의 구조화된 구현 레퍼런스가 부족하다. 본 프로젝트는 커스텀 훅과 유틸리티 분리, Canvas 렌더링, 게임 루프 패턴을 학습 목적으로 직접 구현한다.

### 기술 스택

- **프레임워크**: React 18
- **언어**: TypeScript 5 (strict mode)
- **빌드 도구**: Vite 5
- **렌더링**: HTML5 Canvas API
- **상태 관리**: React 커스텀 훅
- **지속성**: localStorage (하이스코어)
- **백엔드**: 없음 (순수 프론트엔드)

### 범위

**포함 (In Scope)**:
- 20×20 그리드 기반 스네이크 이동 및 충돌 감지
- 키보드 입력 처리 (방향키 / WASD)
- 먹이 생성 및 섭취 처리
- 5단계 레벨 시스템 (속도 점진적 증가)
- 실시간 점수 표시 및 localStorage 하이스코어 저장
- 게임 오버 화면 및 재시작 기능

**제외 (Out of Scope) — 구현하지 않을 것들**:
- 멀티플레이어 및 백엔드 서버
- 사용자 인증 / 회원가입
- 사운드 및 BGM
- 모바일 터치 입력
- 게임 저장 / 불러오기 기능
- 스킨 또는 테마 커스터마이징
- 리더보드 (서버 동기화 점수 집계)

---

## 2. 기능 요구사항 (Functional Requirements)

### REQ-01: 게임 초기화

**[Ubiquitous]** 게임 시스템은 20×20 그리드 기반의 캔버스(400×400px)를 렌더링해야 한다.

**[Ubiquitous]** 게임 시스템은 초기 상태에서 스네이크를 그리드 중앙(위치 10, 10)에 길이 3의 상태로 배치해야 한다.

**[Ubiquitous]** 게임 시스템은 초기 이동 방향을 오른쪽(RIGHT)으로 설정해야 한다.

**[Ubiquitous]** 게임 시스템은 초기 점수를 0으로 설정해야 한다.

**[Ubiquitous]** 게임 시스템은 시작 시 localStorage에서 하이스코어를 불러와야 한다.

---

### REQ-02: 스네이크 이동

**[State-Driven]** 게임이 진행 중(PLAYING)인 동안, 시스템은 현재 레벨 속도(ms) 간격으로 스네이크를 현재 방향으로 한 칸씩 이동시켜야 한다.

**[Event-Driven]** 사용자가 방향키(ArrowUp, ArrowDown, ArrowLeft, ArrowRight) 또는 WASD 키를 입력하면, 시스템은 스네이크의 이동 방향을 해당 방향으로 변경해야 한다.

**[Conditional]** 사용자가 현재 이동 방향의 반대 방향(예: RIGHT ↔ LEFT, UP ↔ DOWN)을 입력하면, 시스템은 방향 변경을 무시하고 현재 방향을 유지해야 한다.

**[Ubiquitous]** 스네이크 이동 시, 시스템은 머리 위치를 새 방향으로 한 칸 이동하고 꼬리의 마지막 세그먼트를 제거하여 이동을 구현해야 한다 (먹이 미섭취 시).

---

### REQ-03: 먹이 생성

**[Ubiquitous]** 게임 시작 시, 시스템은 스네이크가 위치하지 않은 그리드 셀 중 하나를 랜덤으로 선택하여 먹이를 생성해야 한다.

**[Conditional]** 먹이를 생성할 수 있는 빈 셀이 없으면(그리드가 스네이크로 가득 찬 경우), 시스템은 먹이 생성을 건너뛰고 게임 완료 상태를 처리해야 한다.

---

### REQ-04: 먹이 섭취 처리

**[Event-Driven]** 스네이크의 머리가 먹이 위치와 일치하면, 시스템은 다음을 순서대로 실행해야 한다:
1. 스네이크 길이를 1 증가시킨다 (꼬리 세그먼트 유지).
2. 현재 점수에 10점을 가산한다.
3. 새로운 먹이를 스네이크가 위치하지 않은 랜덤 셀에 생성한다.
4. 갱신된 점수를 기준으로 레벨을 재계산한다.

---

### REQ-05: 벽 충돌 감지

**[Event-Driven]** 스네이크의 머리가 그리드 경계(x < 0, x >= 20, y < 0, y >= 20) 밖으로 이동하면, 시스템은 게임 상태를 GAME_OVER로 전환해야 한다.

---

### REQ-06: 자체 충돌 감지

**[Event-Driven]** 스네이크의 머리 위치가 자신의 몸통(2번째 세그먼트 이후) 중 하나와 동일하면, 시스템은 게임 상태를 GAME_OVER로 전환해야 한다.

---

### REQ-07: 레벨 시스템

**[Ubiquitous]** 게임 시스템은 다음의 레벨-속도 매핑을 적용해야 한다:

| 레벨 | 점수 임계값 | 이동 간격 |
|------|------------|----------|
| 1    | 0점 이상   | 100ms    |
| 2    | 30점 이상  | 90ms     |
| 3    | 70점 이상  | 80ms     |
| 4    | 120점 이상 | 70ms     |
| 5    | 180점 이상 | 60ms     |

**[Event-Driven]** 먹이 섭취로 인해 점수가 레벨 임계값을 초과하면, 시스템은 즉시 해당 레벨의 이동 간격으로 게임 루프 속도를 갱신해야 한다.

**[Ubiquitous]** 현재 레벨 번호는 스코어보드에 실시간으로 표시되어야 한다.

---

### REQ-08: 점수 표시

**[State-Driven]** 게임이 진행 중인 동안, 시스템은 현재 점수, 현재 레벨, 현재 세션 하이스코어를 스코어보드에 실시간으로 표시해야 한다.

---

### REQ-09: 하이스코어 저장 및 로드

**[Event-Driven]** 게임이 GAME_OVER 상태로 전환되면, 시스템은 현재 점수가 localStorage에 저장된 하이스코어보다 높으면 새 점수를 `snakeHighScore` 키로 localStorage에 저장해야 한다.

**[Event-Driven]** 게임이 초기화되면(첫 로드 또는 재시작), 시스템은 localStorage의 `snakeHighScore` 키에서 하이스코어를 불러와 스코어보드에 표시해야 한다.

**[Conditional]** localStorage에 `snakeHighScore` 키가 없으면, 시스템은 하이스코어를 0으로 표시해야 한다.

---

### REQ-10: 게임 오버 화면

**[Event-Driven]** 게임 상태가 GAME_OVER로 전환되면, 시스템은 다음 정보를 포함한 게임 오버 화면(모달)을 표시해야 한다:
- "게임 오버" 제목
- 이번 게임의 최종 점수
- 갱신된 하이스코어
- "다시 시작" 버튼

---

### REQ-11: 게임 재시작

**[Event-Driven]** 사용자가 "다시 시작" 버튼을 클릭하면, 시스템은 게임 상태를 REQ-01의 초기 상태로 완전히 리셋하고 새 게임을 시작해야 한다.

**[Ubiquitous]** 재시작 시, 이전 세션의 하이스코어는 유지되어야 한다.

---

## 3. 비기능 요구사항 (Non-Functional Requirements)

### NFR-01: 성능

**[Ubiquitous]** 게임 시스템은 브라우저에서 60 FPS 이상의 렌더링 성능을 유지해야 한다.

**[Ubiquitous]** Canvas 렌더링은 매 프레임마다 전체 화면을 지우고 재그리는 방식으로 구현해야 하며, 한 프레임의 렌더링 시간은 16ms를 초과해서는 안 된다.

---

### NFR-02: 브라우저 호환성

**[Ubiquitous]** 게임은 다음 모던 브라우저의 최신 안정 버전에서 동작해야 한다:
- Google Chrome
- Mozilla Firefox
- Apple Safari

**[Ubiquitous]** 게임은 IE11 또는 레거시 브라우저를 지원하지 않는다.

---

### NFR-03: 코드 품질

**[Ubiquitous]** 모든 TypeScript 코드는 `strict: true` 모드로 컴파일되어야 하며 타입 오류가 없어야 한다.

**[Ubiquitous]** 전체 코드베이스의 테스트 커버리지는 85% 이상을 유지해야 한다.

**[Ubiquitous]** 모든 유틸리티 함수(충돌 감지, 점수 계산, 게임 로직)는 순수 함수(pure function)로 작성하여 사이드 이펙트 없이 단위 테스트가 가능해야 한다.

---

## 4. 구현 계획 (Implementation Plan)

### Phase 1 — 타입 정의 및 상수 (Priority: High)

**목표**: 전체 게임에서 공유되는 타입과 상수를 먼저 정의하여 구현 일관성 확보.

**파일 목록**:

| 파일 경로 | 내용 |
|-----------|------|
| `src/types/game.ts` | `Position`, `Direction`, `SnakeSegment`, `Food`, `GameState`, `GameStatus` 인터페이스 및 타입 |
| `src/types/input.ts` | `KeyboardEvent` 관련 타입, 방향 매핑 타입 |
| `src/types/events.ts` | 게임 이벤트 타입 정의 |
| `src/constants/game.ts` | `GRID_SIZE = 20`, `CANVAS_SIZE = 400`, `CELL_SIZE = 20`, `SCORE_PER_FOOD = 10` |
| `src/constants/levels.ts` | `LEVEL_THRESHOLDS = [0, 30, 70, 120, 180]`, `LEVEL_SPEEDS = [100, 90, 80, 70, 60]` |
| `src/constants/colors.ts` | 캔버스 렌더링용 색상 상수 |

---

### Phase 2 — 유틸리티 함수 (Priority: High)

**목표**: 순수 함수로 게임 로직 핵심을 분리하여 독립적인 단위 테스트 확보.

**파일 목록**:

| 파일 경로 | 주요 함수 |
|-----------|----------|
| `src/utils/collision.ts` | `isWallCollision(position, gridSize)`, `isSelfCollision(head, body)` |
| `src/utils/scoring.ts` | `calculateScore(current, foodEaten)`, `getLevelByScore(score)`, `getSpeedByLevel(level)` |
| `src/utils/gameLogic.ts` | `getNextHeadPosition(head, direction)`, `generateFood(snake, gridSize)`, `isOppositeDirection(current, next)` |

---

### Phase 3 — 커스텀 훅 (Priority: High)

**목표**: React 컴포넌트에서 게임 로직을 분리하여 관심사 분리(SoC) 달성.

**파일 목록**:

| 파일 경로 | 역할 |
|-----------|------|
| `src/hooks/useKeyboard.ts` | 키보드 이벤트 리스너 등록/해제, 방향 상태 관리 |
| `src/hooks/useGameLoop.ts` | `setInterval` 기반 게임 루프, 속도 동적 조절 |
| `src/hooks/useGameState.ts` | 전체 게임 상태 통합 관리 (스네이크, 먹이, 점수, 레벨, 상태) |

---

### Phase 4 — 컴포넌트 (Priority: High)

**목표**: Canvas 렌더링 및 UI 컴포넌트를 구성하여 플레이 가능한 게임 완성.

**파일 목록**:

| 파일 경로 | 역할 |
|-----------|------|
| `src/components/GameBoard.tsx` | HTML5 Canvas 렌더링 (그리드, 스네이크, 먹이) |
| `src/components/ScoreBoard.tsx` | 현재 점수, 레벨, 하이스코어 표시 |
| `src/components/GameOverModal.tsx` | 게임 오버 화면, 최종 점수, 재시작 버튼 |
| `src/App.tsx` | 최상위 컴포넌트, 훅 통합, 레이아웃 구성 |

---

## 5. 인수 조건 (Acceptance Criteria)

### AC-01: 게임 초기화 (REQ-01 대응)

```
Given  브라우저에서 게임 페이지가 로드될 때
When   컴포넌트가 마운트되면
Then   - 400×400px Canvas가 렌더링된다
       - 스네이크는 (10, 10) 위치에 길이 3으로 표시된다
       - 초기 점수는 0이다
       - 초기 레벨은 1이다
       - 먹이가 스네이크와 겹치지 않는 위치에 하나 표시된다
```

### AC-02: 방향 전환 (REQ-02 대응)

```
Given  게임이 진행 중이고 스네이크가 오른쪽으로 이동 중일 때
When   사용자가 ArrowUp 키를 누르면
Then   스네이크는 다음 이동 프레임에서 위쪽으로 방향을 바꾼다

Given  게임이 진행 중이고 스네이크가 오른쪽으로 이동 중일 때
When   사용자가 ArrowLeft 키를 누르면
Then   스네이크는 방향을 변경하지 않고 오른쪽으로 계속 이동한다
```

### AC-03: 먹이 섭취 (REQ-04 대응)

```
Given  스네이크의 머리가 먹이 위치를 향해 이동 중일 때
When   스네이크 머리가 먹이 위치와 동일해지면
Then   - 스네이크 길이가 1 증가한다
       - 점수가 10점 증가한다
       - 이전 먹이는 사라지고 새 먹이가 스네이크와 겹치지 않는 위치에 생성된다
```

### AC-04: 벽 충돌 (REQ-05 대응)

```
Given  스네이크가 그리드 오른쪽 가장자리(x=19)에서 오른쪽으로 이동 중일 때
When   다음 이동 프레임이 실행되면
Then   게임 상태가 GAME_OVER로 전환되고 게임 오버 화면이 표시된다
```

### AC-05: 자체 충돌 (REQ-06 대응)

```
Given  스네이크가 자신의 몸통 쪽으로 이동할 수 있는 위치에 있을 때
When   스네이크 머리가 자신의 몸통 세그먼트와 동일한 위치에 도달하면
Then   게임 상태가 GAME_OVER로 전환되고 게임 오버 화면이 표시된다
```

### AC-06: 레벨 업 (REQ-07 대응)

```
Given  게임 진행 중 현재 점수가 20점일 때
When   먹이를 섭취하여 점수가 30점이 되면
Then   - 레벨이 2로 변경된다
       - 게임 루프 속도가 100ms에서 90ms로 빨라진다
       - 스코어보드에 레벨 2가 표시된다
```

### AC-07: 하이스코어 저장 (REQ-09 대응)

```
Given  localStorage의 하이스코어가 50점이고 현재 게임 점수가 80점일 때
When   게임이 GAME_OVER 상태로 전환되면
Then   localStorage의 `snakeHighScore` 값이 80으로 갱신된다
```

### AC-08: 하이스코어 미갱신 (REQ-09 대응)

```
Given  localStorage의 하이스코어가 100점이고 현재 게임 점수가 60점일 때
When   게임이 GAME_OVER 상태로 전환되면
Then   localStorage의 `snakeHighScore` 값은 100으로 유지된다
```

### AC-09: 게임 재시작 (REQ-11 대응)

```
Given  게임이 GAME_OVER 상태이고 하이스코어가 80점일 때
When   사용자가 "다시 시작" 버튼을 클릭하면
Then   - 스네이크가 초기 위치로 리셋된다
       - 점수가 0으로 리셋된다
       - 레벨이 1로 리셋된다
       - 하이스코어는 80점으로 유지된다
       - 게임 상태가 PLAYING으로 전환된다
```

---

## 6. 제외 사항 (Exclusions — What NOT to Build)

이 SPEC의 구현 범위에서 명시적으로 제외되는 항목:

1. **멀티플레이어**: 2인 이상 동시 플레이, 서버 동기화, 온라인 대전 기능은 구현하지 않는다.
2. **백엔드 서버**: REST API, WebSocket 서버, 데이터베이스 연동은 구현하지 않는다.
3. **사용자 인증**: 로그인, 회원가입, OAuth 연동은 구현하지 않는다.
4. **사운드**: 배경음악(BGM), 효과음(SFX), 오디오 API 사용은 구현하지 않는다.
5. **모바일 터치 입력**: 스와이프 제스처, 터치 이벤트 처리는 구현하지 않는다.
6. **게임 저장/불러오기**: 진행 중인 게임 상태의 저장 및 복구 기능은 구현하지 않는다.
7. **스킨/테마**: 뱀 외관 커스터마이징, 다크모드, 색상 테마는 구현하지 않는다.
8. **글로벌 리더보드**: 서버 동기화 기반의 점수 순위 집계는 구현하지 않는다.
9. **일시정지 기능**: ESC 키를 통한 게임 일시정지는 이 SPEC의 범위에 포함되지 않는다.
10. **애니메이션 효과**: 먹이 섭취 시 파티클, 레벨업 연출 등의 시각 효과는 구현하지 않는다.
