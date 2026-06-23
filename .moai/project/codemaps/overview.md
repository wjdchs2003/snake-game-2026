# 아키텍처 개요

> 신규 프로젝트 — 코드베이스가 아직 없습니다. 구현 후 `/moai codemaps` 를 실행하면 자동 생성됩니다.

## 프로젝트 목표

- **프로젝트명**: Snake Game 2026
- **플랫폼**: 웹 브라우저 (React + TypeScript + HTML5 Canvas)
- **목적**: 포트폴리오 및 학습용 스네이크 게임

## 예정 아키텍처

```
src/
├── components/   # React UI 컴포넌트 (GameBoard, Snake, Food, ScoreBoard)
├── hooks/        # 커스텀 훅 (useGameLoop, useKeyboard, useGameState)
├── utils/        # 유틸리티 함수 (충돌 감지, 점수 계산)
├── types/        # TypeScript 타입 정의
└── constants/    # 게임 설정 상수
```
