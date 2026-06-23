# 기술 스택 가이드

## 프로젝트 개요

**프로젝트명**: Snake Game 2026

**프로젝트 타입**: 클라이언트 사이드 웹 게임

**주요 특징**: 
- 순수 클라이언트 사이드 구현 (백엔드 의존도 없음)
- TypeScript 기반 타입 안전 개발
- React를 활용한 컴포넌트 기반 아키텍처
- HTML5 Canvas로 직접 그래픽 렌더링

---

## 핵심 기술 스택

### 프로그래밍 언어

**TypeScript**
- 버전: 5.0 이상
- 역할: 정적 타입 체크로 개발 안정성 향상
- 이점:
  - 컴파일 타임 타입 검사로 런타임 오류 방지
  - IDE 자동완성 및 리팩토링 지원 향상
  - 코드 의도 명확화 (타입이 일종의 문서)
  - 장기 유지보수성 향상

**JavaScript (ES2020+)**
- 역할: TypeScript로 컴파일되는 기본 언어
- 타겟: ES2020 이상의 최신 브라우저 지원

### 프런트엔드 프레임워크

**React**
- 버전: 18.x
- 역할: UI 컴포넌트 기반 개발
- 주요 기능:
  - 컴포넌트 재사용으로 코드 중복 제거
  - 상태 관리 (useState, useReducer)
  - 사이드 이펙트 관리 (useEffect)
  - 성능 최적화 (useMemo, useCallback)
- 사용 예시:
  ```typescript
  import React, { useState } from 'react';
  
  function GameBoard() {
    const [gameState, setGameState] = useState(initialState);
    return <canvas id="gameCanvas" />;
  }
  ```

**React DOM**
- 버전: 18.x
- 역할: React 컴포넌트를 DOM에 렌더링

### 빌드 도구

**Vite**
- 버전: 5.0 이상
- 역할: 빠른 개발 서버 및 프로덕션 빌드
- 특징:
  - ES modules 기반 빠른 핫 모듈 리로딩 (HMR)
  - 최소한의 설정으로 즉시 시작 가능
  - TypeScript 자동 컴파일
  - 프로덕션 최적화 (자동 코드 분할, 미니피케이션)
- 빌드 명령:
  ```bash
  npm run dev      # 개발 서버 시작
  npm run build    # 프로덕션 빌드
  npm run preview  # 빌드 결과 미리보기
  ```

---

## 핵심 의존성 (Dependencies)

### 프로덕션 의존성

#### react (^18.0.0)
```json
{
  "name": "react",
  "version": "^18.0.0"
}
```
- 목적: UI 컴포넌트 개발
- 설치: `npm install react`

#### react-dom (^18.0.0)
```json
{
  "name": "react-dom",
  "version": "^18.0.0"
}
```
- 목적: React 컴포넌트를 실제 DOM에 렌더링
- 설치: `npm install react-dom`

#### typescript (~5.0.0)
```json
{
  "name": "typescript",
  "version": "~5.0.0"
}
```
- 목적: TypeScript 타입 체크 및 컴파일
- 설치: `npm install typescript`

### 개발 의존성 (devDependencies)

#### vite (^5.0.0)
```json
{
  "name": "vite",
  "version": "^5.0.0"
}
```
- 목적: 빌드 도구 및 개발 서버
- 설치: `npm install --save-dev vite`

#### @vitejs/plugin-react (^4.0.0)
```json
{
  "name": "@vitejs/plugin-react",
  "version": "^4.0.0"
}
```
- 목적: Vite에서 React JSX 지원
- 설치: `npm install --save-dev @vitejs/plugin-react`

#### @types/react (~18.0.0)
```json
{
  "name": "@types/react",
  "version": "~18.0.0"
}
```
- 목적: React TypeScript 타입 정의
- 설치: `npm install --save-dev @types/react`

#### @types/react-dom (~18.0.0)
```json
{
  "name": "@types/react-dom",
  "version": "~18.0.0"
}
```
- 목적: React DOM TypeScript 타입 정의
- 설치: `npm install --save-dev @types/react-dom`

---

## 의존성 설치 및 관리

### 초기 설치

**NPM 사용**:
```bash
# 프로젝트 생성
npm create vite@latest snake-game-2026 -- --template react-ts

# 디렉토리 이동
cd snake-game-2026

# 의존성 설치
npm install
```

**PNPM 사용** (선택적, 더 빠른 대안):
```bash
pnpm install
```

### 의존성 확인

```bash
# 설치된 패키지 목록 확인
npm list

# 업데이트 가능한 패키지 확인
npm outdated

# package-lock.json 파일로 정확한 버전 고정
npm ci  # clean install
```

### 의존성 업데이트

```bash
# 특정 패키지 업데이트
npm update react react-dom

# 모든 패키지 최신 버전으로 업데이트
npm update
```

---

## 개발 환경 요구사항

### 시스템 요구사항

**Node.js**
- 최소 버전: 18.0.0 (LTS)
- 권장 버전: 20.0.0 이상 (현재 LTS)
- 확인 명령: `node --version`

**NPM**
- 최소 버전: 9.0.0
- 권장 버전: 10.0.0 이상
- 확인 명령: `npm --version`

**운영체제**
- Windows 10 이상
- macOS 10.13 이상
- Linux (Ubuntu 18.04 이상 권장)

### 개발 환경 설정

**필수 도구**:
1. Node.js 및 NPM 설치
2. 코드 에디터 (VS Code, WebStorm 등)
3. 웹 브라우저 (Chrome, Firefox, Safari 등)

**권장 VS Code 확장**:
- ES7+ React/Redux/React-Native snippets
- TypeScript Vue Plugin
- Prettier - Code formatter
- ESLint
- Thunder Client (API 테스트, 선택적)

**설정 파일 확인**:
```bash
node --version      # v20.x.x 이상
npm --version       # 10.x.x 이상
npx vite --version  # Vite 설치 확인
```

---

## 아키텍처 - Canvas 렌더링

### HTML5 Canvas API

**목적**: 2D 그래픽 직접 렌더링으로 성능 최적화

**주요 특징**:
- 픽셀 단위 정밀한 그래픽 제어
- DOM 조작 오버헤드 없음
- 복잡한 게임 그래픽에 최적화
- 일반적인 웹 UI보다 훨씬 빠른 렌더링

**사용 예시**:
```typescript
const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

// 뱀 그리기
ctx.fillStyle = '#00ff00';
ctx.fillRect(x, y, size, size);

// 먹이 그리기
ctx.fillStyle = '#ff0000';
ctx.fillRect(foodX, foodY, size, size);
```

**성능 특성**:
- 프레임 레이트: 60 FPS 유지 가능
- 응답 시간: 16ms 이하 (60 FPS 기준)
- 메모리 사용: 최소한 (HTML 요소 생성 없음)

### React와의 통합

**Canvas 엘리먼트 관리**:
```typescript
import { useRef, useEffect } from 'react';

function GameBoard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    
    // 게임 렌더링 로직
    renderGame(ctx);
  }, [gameState]);

  return <canvas ref={canvasRef} width={400} height={400} />;
}
```

---

## 프로젝트 구성 파일

### package.json

**주요 필드**:
```json
{
  "name": "snake-game-2026",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.x.x",
    "react-dom": "^18.x.x"
  },
  "devDependencies": {
    "@types/react": "~18.x.x",
    "@types/react-dom": "~18.x.x",
    "@vitejs/plugin-react": "^4.x.x",
    "typescript": "~5.x.x",
    "vite": "^5.x.x"
  }
}
```

### tsconfig.json

**목적**: TypeScript 컴파일 설정

**주요 설정**:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"],
  "exclude": ["node_modules"]
}
```

**주요 옵션 설명**:
- `target: "ES2020"`: 최신 자바스크립트 문법 지원
- `jsx: "react-jsx"`: React 17+ JSX 변환 (자동 import)
- `strict: true`: 모든 엄격한 타입 체크 활성화
- `moduleResolution: "bundler"`: Vite와 호환되는 모듈 해석

### vite.config.ts

**목적**: Vite 빌드 및 개발 서버 설정

**기본 설정**:
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
```

**주요 옵션**:
- `port: 5173`: 개발 서버 포트
- `outDir: 'dist'`: 빌드 출력 디렉토리
- `sourcemap: false`: 프로덕션 소스맵 비활성화 (크기 감소)

---

## 개발 워크플로우

### 개발 서버 시작

```bash
npm run dev
```

결과:
```
VITE v5.x.x ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

브라우저에서 http://localhost:5173/ 접속

### 핫 모듈 리로딩 (HMR)

**특징**:
- 파일 저장 시 자동으로 브라우저 업데이트
- 애플리케이션 상태 유지 (필요한 경우)
- 서버 재시작 불필요

**사용 예**:
1. `src/components/GameBoard.tsx` 수정
2. 파일 저장
3. 브라우저에서 즉시 변경사항 적용 (새로고침 불필요)

### 프로덕션 빌드

```bash
npm run build
```

결과:
- TypeScript 컴파일 (tsc 실행)
- 최적화된 번들 생성
- `dist/` 디렉토리에 빌드 파일 생성
- 자동 코드 분할 및 미니피케이션

### 빌드 결과 미리보기

```bash
npm run preview
```

로컬에서 프로덕션 빌드 결과 확인

---

## 성능 고려사항

### 렌더링 성능

**Canvas 렌더링**:
- 프레임 레이트: 60 FPS 유지
- 게임 루프: requestAnimationFrame 또는 setInterval 사용
- 권장 주기: 16-20ms (초당 50-60 프레임)

**상태 업데이트**:
```typescript
// 비효율: 매 프레임마다 전체 상태 업데이트
setGameState({...newState});

// 효율: 필요한 부분만 업데이트
setGameState(prev => ({...prev, score: newScore}));
```

### 번들 크기

**최적화 방법**:
- Tree shaking: 사용하지 않는 코드 제거
- Code splitting: 동적 import로 코드 분할
- 미니피케이션: Vite 자동 적용

**예상 번들 크기**:
- React: ~42KB (gzip)
- React DOM: ~130KB (gzip)
- 게임 코드: ~10-20KB (gzip)
- 총합: ~200KB 미만

---

## 백엔드 의존성 없음

### 순수 클라이언트 사이드 아키텍처

**특징**:
- 모든 로직이 브라우저에서 실행
- 서버 요청 없음
- 네트워크 오버헤드 없음
- 배포 복잡도 감소

**데이터 저장소**:
```typescript
// 로컬 스토리지에 하이스코어 저장
localStorage.setItem('highScore', score.toString());
const savedScore = localStorage.getItem('highScore');
```

**포함되지 않는 기술**:
- Node.js 백엔드 (Express, Fastify 등)
- 데이터베이스 (PostgreSQL, MongoDB 등)
- API 서버
- 인증/인가 시스템

---

## 배포 옵션

### 정적 호스팅

**권장 플랫폼**:
1. **Vercel**
   - GitHub 연동 자동 배포
   - 무료 HTTPS
   - 글로벌 CDN

2. **Netlify**
   - 간편한 배포
   - 무료 도메인
   - 자동 빌드

3. **GitHub Pages**
   - 완전 무료
   - GitHub 저장소 기반
   - 커스텀 도메인 지원

**배포 명령**:
```bash
npm run build
# dist/ 폴더 내용을 호스팅 서비스에 업로드
```

---

## 버전 정책

### 주요 버전 업데이트

**React 18.x**
- 동시성 렌더링 지원
- useTransition, useDeferredValue 훅
- 자동 배칭

**TypeScript 5.x**
- 성능 개선
- 데코레이터 정식 지원
- const 타입 매개변수

**Vite 5.x**
- 더 빠른 빌드
- 향상된 에러 메시지
- 개선된 HMR

### 보안 업데이트

```bash
# 보안 취약점 확인
npm audit

# 자동 수정 가능한 취약점 해결
npm audit fix

# 수동 검토 후 업데이트
npm update
```

---

## 문제 해결

### 의존성 설치 오류

```bash
# 캐시 정리
npm cache clean --force

# node_modules 완전 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install
```

### 포트 충돌

```bash
# 다른 포트 사용
npm run dev -- --port 5174
```

### TypeScript 컴파일 오류

```bash
# TypeScript 재컴파일
npx tsc --noEmit

# 타입 정의 재확인
npm ls @types/react @types/react-dom
```

---

## 참고 자료

### 공식 문서
- [React 공식 문서](https://react.dev/)
- [TypeScript 공식 문서](https://www.typescriptlang.org/)
- [Vite 공식 문서](https://vitejs.dev/)
- [MDN Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

### 학습 자료
- React Hooks 가이드
- TypeScript Handbook
- Canvas 기초 튜토리얼
- 게임 루프 아키텍처 패턴
