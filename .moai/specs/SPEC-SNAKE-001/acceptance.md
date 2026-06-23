---
id: SPEC-SNAKE-001
document: acceptance
version: 1.0.0
created: 2026-06-23
updated: 2026-06-23
---

# SPEC-SNAKE-001 인수 조건 (Acceptance Criteria)

## 테스트 전략 개요

TDD(테스트 주도 개발) 방식으로 진행한다:

1. **단위 테스트** — 유틸리티 함수 (충돌 감지, 점수 계산, 게임 로직)
2. **통합 테스트** — 커스텀 훅 (useGameState, useKeyboard, useGameLoop)
3. **컴포넌트 테스트** — GameOverModal, ScoreBoard 렌더링 검증
4. **E2E 시나리오** — 완전한 게임 흐름 수동 검증

테스트 도구: Vitest + React Testing Library

---

## Given-When-Then 시나리오

### AC-01: 게임 초기화 상태 검증

**대응 요구사항**: REQ-01

```
Given  브라우저에서 스네이크 게임 페이지가 처음 로드될 때
When   App 컴포넌트가 마운트되면
Then   - 400×400px Canvas 요소가 DOM에 존재한다
       - 초기 게임 상태의 score가 0이다
       - 초기 게임 상태의 level이 1이다
       - 초기 스네이크 head 위치가 {x: 10, y: 10}이다
       - 초기 스네이크 길이가 3이다
       - 초기 방향이 'RIGHT'이다
       - 먹이가 스네이크 세그먼트와 겹치지 않는 위치에 하나 존재한다
       - 게임 상태(status)가 'PLAYING'이다
```

---

### AC-02: 방향 전환 — 정상 전환

**대응 요구사항**: REQ-02

```
Given  게임이 PLAYING 상태이고 스네이크 방향이 RIGHT일 때
When   사용자가 ArrowUp 키를 누르면
Then   다음 게임 루프 틱에서 스네이크는 위쪽(y 감소 방향)으로 한 칸 이동한다

Given  게임이 PLAYING 상태이고 스네이크 방향이 UP일 때
When   사용자가 'a' 키(WASD - 왼쪽)를 누르면
Then   다음 게임 루프 틱에서 스네이크는 왼쪽(x 감소 방향)으로 한 칸 이동한다
```

---

### AC-03: 방향 전환 — 반대 방향 차단

**대응 요구사항**: REQ-02

```
Given  게임이 PLAYING 상태이고 스네이크 방향이 RIGHT일 때
When   사용자가 ArrowLeft 키를 누르면
Then   스네이크 방향은 RIGHT 그대로 유지된다
       (이동 방향이 LEFT로 변경되지 않는다)

Given  게임이 PLAYING 상태이고 스네이크 방향이 UP일 때
When   사용자가 ArrowDown 키를 누르면
Then   스네이크 방향은 UP 그대로 유지된다
```

---

### AC-04: 먹이 생성 위치 유효성

**대응 요구사항**: REQ-03

```
Given  스네이크가 현재 그리드 위치를 점유 중일 때
When   generateFood 함수가 호출되면
Then   반환된 Position은 스네이크의 어떤 세그먼트 위치와도 일치하지 않는다
       반환된 Position은 0 <= x < 20, 0 <= y < 20 범위 내에 있다
```

---

### AC-05: 먹이 섭취 처리

**대응 요구사항**: REQ-04

```
Given  스네이크 head가 {x: 5, y: 5}이고 먹이가 {x: 5, y: 5}에 있을 때
When   게임 루프 틱이 실행되면
Then   - 스네이크 길이가 1 증가한다 (꼬리 세그먼트가 유지된다)
       - 점수가 이전 점수 + 10이 된다
       - 새로운 먹이가 스네이크 세그먼트와 겹치지 않는 위치에 생성된다
       - 이전 먹이는 더 이상 존재하지 않는다
```

---

### AC-06: 벽 충돌 감지

**대응 요구사항**: REQ-05

```
Given  스네이크 head가 {x: 19, y: 10}이고 방향이 RIGHT일 때
When   게임 루프 틱이 실행되면
Then   게임 상태(status)가 'GAME_OVER'로 전환된다

Given  스네이크 head가 {x: 0, y: 10}이고 방향이 LEFT일 때
When   게임 루프 틱이 실행되면
Then   게임 상태(status)가 'GAME_OVER'로 전환된다

Given  스네이크 head가 {x: 10, y: 0}이고 방향이 UP일 때
When   게임 루프 틱이 실행되면
Then   게임 상태(status)가 'GAME_OVER'로 전환된다

Given  스네이크 head가 {x: 10, y: 19}이고 방향이 DOWN일 때
When   게임 루프 틱이 실행되면
Then   게임 상태(status)가 'GAME_OVER'로 전환된다
```

---

### AC-07: 자체 충돌 감지

**대응 요구사항**: REQ-06

```
Given  스네이크 body가 [{x:5,y:5}, {x:4,y:5}, {x:3,y:5}, {x:3,y:6}, {x:4,y:6}, {x:5,y:6}]이고
       head가 {x:5,y:5}를 향해 이동할 상황일 때
When   isSelfCollision({x:5,y:5}, body.slice(1)) 함수가 호출되면
Then   true를 반환한다

Given  스네이크 head의 다음 위치가 자신의 몸통 세그먼트와 일치할 때
When   게임 루프 틱이 실행되면
Then   게임 상태(status)가 'GAME_OVER'로 전환된다
```

---

### AC-08: 레벨 전환 — 속도 갱신

**대응 요구사항**: REQ-07

```
Given  현재 점수가 29이고 레벨이 1(속도 100ms)일 때
When   먹이를 섭취하여 점수가 30이 되면
Then   - 레벨이 2로 변경된다
       - 게임 루프 간격이 90ms로 갱신된다
       - 스코어보드에 레벨 2가 표시된다

Given  현재 점수가 179이고 레벨이 4(속도 70ms)일 때
When   먹이를 섭취하여 점수가 180이 되면
Then   - 레벨이 5로 변경된다
       - 게임 루프 간격이 60ms로 갱신된다
```

---

### AC-09: 레벨별 점수 임계값 전체 검증

**대응 요구사항**: REQ-07

```
Given  getLevelByScore 함수에 각 점수를 입력할 때
When   아래 값들을 호출하면
Then   각각 기대 레벨을 반환한다:
       - getLevelByScore(0)   → 1
       - getLevelByScore(29)  → 1
       - getLevelByScore(30)  → 2
       - getLevelByScore(69)  → 2
       - getLevelByScore(70)  → 3
       - getLevelByScore(119) → 3
       - getLevelByScore(120) → 4
       - getLevelByScore(179) → 4
       - getLevelByScore(180) → 5
       - getLevelByScore(999) → 5
```

---

### AC-10: 하이스코어 갱신 (신기록 달성)

**대응 요구사항**: REQ-09

```
Given  localStorage의 'snakeHighScore'가 50이고
       현재 게임의 최종 점수가 80일 때
When   게임 상태가 GAME_OVER로 전환되면
Then   localStorage의 'snakeHighScore' 값이 80으로 갱신된다
       게임 오버 화면에 하이스코어로 80이 표시된다
```

---

### AC-11: 하이스코어 미갱신 (신기록 미달성)

**대응 요구사항**: REQ-09

```
Given  localStorage의 'snakeHighScore'가 100이고
       현재 게임의 최종 점수가 60일 때
When   게임 상태가 GAME_OVER로 전환되면
Then   localStorage의 'snakeHighScore' 값은 100으로 유지된다
       게임 오버 화면에 하이스코어로 100이 표시된다
```

---

### AC-12: localStorage 없을 때 기본값

**대응 요구사항**: REQ-09

```
Given  localStorage에 'snakeHighScore' 키가 없을 때
When   게임이 초기화되면
Then   하이스코어는 0으로 표시된다
```

---

### AC-13: 게임 오버 화면 표시

**대응 요구사항**: REQ-10

```
Given  게임이 PLAYING 상태에서 충돌이 발생했을 때
When   게임 상태가 GAME_OVER로 전환되면
Then   - "게임 오버" 제목이 화면에 표시된다
       - 최종 점수가 화면에 표시된다
       - 하이스코어가 화면에 표시된다
       - "다시 시작" 버튼이 화면에 표시된다
       - 게임 오버 모달이 Canvas 위에 오버레이로 표시된다
```

---

### AC-14: 게임 재시작 완전 리셋

**대응 요구사항**: REQ-11

```
Given  게임이 GAME_OVER 상태이고 하이스코어가 80이며
       이전 게임 점수가 80이었을 때
When   사용자가 "다시 시작" 버튼을 클릭하면
Then   - 게임 상태(status)가 'PLAYING'으로 전환된다
       - 점수(score)가 0으로 리셋된다
       - 레벨(level)이 1로 리셋된다
       - 스네이크가 초기 위치({x:10, y:10}, 길이 3)로 리셋된다
       - 방향이 RIGHT로 리셋된다
       - 하이스코어는 80으로 유지된다
       - 새로운 먹이가 생성된다
       - 게임 오버 화면이 사라진다
```

---

## 엣지 케이스 (Edge Cases)

### EC-01: 빠른 연속 방향 전환

```
Given  스네이크가 RIGHT 방향으로 이동 중이고 한 틱에 여러 키 입력이 들어올 때
When   같은 틱 내에 ArrowUp → ArrowLeft 순서로 입력되면
Then   해당 틱에서는 ArrowUp 방향 변경만 적용한다
       (방향 큐 또는 마지막 유효 입력 처리 방식 중 하나로 구현)
```

### EC-02: 게임 오버 시 키 입력 무시

```
Given  게임 상태가 GAME_OVER일 때
When   사용자가 방향키를 누르면
Then   게임 상태에 아무런 변화가 없다 (키 입력이 무시된다)
```

### EC-03: 그리드 가득 찬 경우 (이론적)

```
Given  스네이크가 전체 400개 셀(20×20)을 모두 점유했을 때
When   generateFood 함수가 호출되면
Then   함수는 무한 루프에 빠지지 않고 적절히 처리한다
       (빈 셀 탐색 실패 시 null 반환 또는 게임 완료 처리)
```

### EC-04: localStorage 접근 실패

```
Given  브라우저의 개인정보 보호 모드로 localStorage 접근이 불가할 때
When   하이스코어 저장 또는 로드가 시도되면
Then   게임은 정상적으로 동작하며 (try-catch 처리)
       하이스코어는 0으로 표시된다 (세션 내 인메모리 값 사용)
```

---

## 단위 테스트 계획

### 충돌 감지 테스트 (`src/utils/collision.test.ts`)

| 테스트 케이스 | 입력 | 기대 출력 |
|-------------|------|----------|
| 벽 충돌 — 오른쪽 경계 초과 | `{x:20, y:10}`, gridSize=20 | `true` |
| 벽 충돌 — 왼쪽 경계 미만 | `{x:-1, y:10}`, gridSize=20 | `true` |
| 벽 충돌 — 위쪽 경계 미만 | `{x:10, y:-1}`, gridSize=20 | `true` |
| 벽 충돌 — 아래쪽 경계 초과 | `{x:10, y:20}`, gridSize=20 | `true` |
| 벽 충돌 없음 — 경계 내 | `{x:0, y:0}`, gridSize=20 | `false` |
| 자체 충돌 있음 | head={x:5,y:5}, body=[{x:5,y:5},...] | `true` |
| 자체 충돌 없음 | head={x:5,y:5}, body=[{x:4,y:5},...] | `false` |

### 점수 계산 테스트 (`src/utils/scoring.test.ts`)

| 테스트 케이스 | 입력 | 기대 출력 |
|-------------|------|----------|
| 점수 계산 | score=0, foodEaten=1 | 10 |
| 점수 계산 누적 | score=20, foodEaten=1 | 30 |
| 레벨 계산 — 레벨 1 경계 | score=29 | level=1 |
| 레벨 계산 — 레벨 2 임계값 | score=30 | level=2 |
| 레벨 계산 — 레벨 5 | score=180 | level=5 |
| 속도 조회 — 레벨 1 | level=1 | 100 |
| 속도 조회 — 레벨 5 | level=5 | 60 |

### 게임 로직 테스트 (`src/utils/gameLogic.test.ts`)

| 테스트 케이스 | 입력 | 기대 출력 |
|-------------|------|----------|
| 다음 위치 계산 — RIGHT | head={x:5,y:5}, dir='RIGHT' | {x:6, y:5} |
| 다음 위치 계산 — LEFT | head={x:5,y:5}, dir='LEFT' | {x:4, y:5} |
| 다음 위치 계산 — UP | head={x:5,y:5}, dir='UP' | {x:5, y:4} |
| 다음 위치 계산 — DOWN | head={x:5,y:5}, dir='DOWN' | {x:5, y:6} |
| 반대 방향 감지 — RIGHT/LEFT | current='RIGHT', next='LEFT' | `true` |
| 반대 방향 감지 — UP/DOWN | current='UP', next='DOWN' | `true` |
| 반대 방향 아님 | current='RIGHT', next='UP' | `false` |
| 먹이 생성 — 스네이크 외부 위치 | snake=[{x:0,y:0}], gridSize=20 | snake와 겹치지 않는 Position |

---

## Definition of Done (완료 기준)

다음 모든 항목이 충족될 때 SPEC-SNAKE-001 구현이 완료된 것으로 간주한다:

### 기능 완료

- [ ] 모든 EARS 요구사항 (REQ-01 ~ REQ-11) 구현 완료
- [ ] 모든 AC 시나리오 (AC-01 ~ AC-14) 검증 통과
- [ ] 엣지 케이스 (EC-01 ~ EC-04) 처리 확인

### 품질 게이트

- [ ] TypeScript strict 모드 컴파일 오류 0건
- [ ] 전체 테스트 커버리지 85% 이상
- [ ] ESLint 경고 0건
- [ ] 브라우저 3종(Chrome, Firefox, Safari) 최신 버전에서 동작 확인
- [ ] 게임 플레이 중 60 FPS 이상 유지 확인 (Chrome DevTools 기준)

### 구현 검증

- [ ] 레벨 5(180점) 이상 달성 가능한 완전한 게임 플레이 가능
- [ ] localStorage 하이스코어가 페이지 새로고침 후에도 유지됨
- [ ] "다시 시작" 기능이 완전한 상태 리셋을 수행함
- [ ] 모든 엣지 케이스에서 게임이 크래시 없이 정상 동작함
